# SANmox Web UI for Proxmox with NetApp SANtricity (NVMe/RoCE)

Fully web-based UI for managing PVE datastores on NetApp E-Series (SANtricity)

## Introduction

I'm not a big fan of Proxmox VE's storage plugin approach and the repeated sabotage of NVMe/RoCE. You can read the details [here](/2026/11/26/promox-93-netapp-solidfire-plugin.html). 

Executive summary:
- If your E-Series uses one of the supported protocols, such as iSCSI, you can use the PVE UI or CLI after you create and present LUNs to PVE node(s) (i.e. host group in SANtricity). NVMe/RoCE remains crippled despite `nvme` becoming available on PVE 9.3
- NVMe/RoCE lifecycle remains missing, so you need a way to discover and connect. There's SANmox TUI (see the linked post) that can help you with that. Once NVMe connections are in place, you can use `santricity_lvm` plugin to configure Shared LVM datastore.

This post is about another way for **NVMe/RoCE** environments: a Web app that does everything by using:
- PVE API to Proxmox DC API 
- SANtricity API to SANtricity API
- Passwordless SSH to PVE cluster nodes (same approach SANmox TUI takes)

What's the difference compared to SANMox TUI + `santricity_lvm` plugin? It's fully Web-based and still uses `santricity_lvm` plugin because that's required for "custom" storage types such as NVMe/RoCE.

Is that really necessary? Probably not. I know that, since SANmox TUI was released, I received absolutely no feedback. So, I shouldn't really waste weekends on this. 

In any case, it's done, so here's what it does.

## Workflow

The Web app is a NodeJS app that uses a bit of JavaScript (I didn't use [NodeJS client for SANtricity](/2026/12/04/santricity-client-nodejs.html), it's too much for this simple app) - to connect to both PVE 9.3 and SANtricity 12.1.

Assumptions:
- SANtricity with NVMe/RoCE and PVE 9.3 with NVMe/RoCE-capable interfaces
- LUNs are mapped to (and unmapped from) all nodes of a PVE cluster defined as a SANtricity host group 

In other words, classic shared storage cluster with no fancy stuff (like multiple two-node pairs, because we don't pass host names to `santricity_lvm`).

### Provisioning

We create a volume on SANtricity.

![Create SANtricity volume](/assets/images/pve-ui-santricity-01-create-volume.png)

Notification from the UI shows volRef (SANtricity ID) and EUI which PVE will use.

![Create SANtricity volume log](/assets/images/pve-ui-santricity-03-volume-created-log.png)

Next, we map the volume to PVE cluster defined as a SANtricity host group:

![Map SANtricity volume](/assets/images/pve-ui-santricity-04-map-volume-to-pve.png)

That volume ID is prepopulated - there's no need to copy-paste it.

By now, a volume was created on SANtricity and presented to the PVE cluster (`Assigned to`).

![Created SANtricity volume](/assets/images/pve-ui-santricity-02-volume-created.png)

After that we use SSH to connect PVE to the volume:

![Connect PVE to SANtricity volume](/assets/images/pve-ui-santricity-05-connect-pve-to-nvme.png)

The last step is to hand it over to PVE and use `santricity_lvm` plugin:

![Initialize NVMe/RoCE volume in PVE](/assets/images/pve-ui-santricity-06-initialize-pve-disk.png)

`santricity_lvm` is set up, and that is the end of this workflow.

![santricity_lvm setup in PVE](/assets/images/pve-ui-santricity-07-pve-santricity-lvm.png)

End result is a 5.3 GB datastore in PVE:

![santricity_lvm datastore in PVE](/assets/images/pve-ui-santricity-08-pve-santricity-lvm-kvcache_lvm.png)

On SANtricity, the volume is tagged with metadata, so that we can better observe it from EPA. SANmox TUI and SANtricity CSI also use tags.

You may have noticed the app doesn't ask the user to pick the names for LVM and VG. I do that in Firemox (SolidFire TUI) as well. User picks the volume name only. 

If a volume is named kvcache, then the VG and LVM will be named the same with `-vg` and `-lvm` suffixed to that volume name base. When we monitor everything from EPA, it's easy to line it all up and there's no confusion. But you need to pick the volume name carefully and the rest of the names are fixed. Of course, since the app is open source, you can change that if you want.

### Removal

To remove, make sure nothing uses the LVM. Remove VMs, ISOs, CTs, backups, etc. This is the job of PVE admin.

![santricity_lvm datastore removal in PVE](/assets/images/pve-ui-santricity-09-pve-santricity-removal.png)

When the LUN has nothing on it, you will see with "No use detected", which is PVE telling you it has nothing on that LUN.

![santricity_lvm LUN removal in PVE](/assets/images/pve-ui-santricity-10-pve-san-volume-removal.png)

If you're not sure how to tell which LUN to look at, see [the previous post](/2026/11/26/promox-93-netapp-solidfire-plugin.html#nvme-support-circus).

There's just one step in SANmox Web UI, which is to pick the right host group (for the PVE datacenter you're removing from) and the volume you want to remove.

![LUN removal on SANtricity](/assets/images/pve-ui-santricity-11-remove-volume-step.png)

There are two options:
- Delete the LUN, or
- Delete LUN metadata

The latter clears meta tags on the volume and unmaps it from the PVE cluster, but otherwise leaves the LUN. You can rename it and use it for something else, if you want. But most users will delete it, which can't be undone and the KV cache LUN is gone.

![LUN removed from SANtricity](/assets/images/pve-ui-santricity-12-removed-volume.png)

## Other details

The prototype screenshots don't look super nice, but that was a prototype. After a bit of polishing, it's not bad.

With Tailscale or Wireguard to home or office, you can manage storage from your mobile phone. After adding at least basic authentication in front of it, hopefully.

![PVE/SANtricity Web app mobile](/assets/images/pve-ui-santricity-13-mobile-ui.png)

Same on desktop:

![PVE/SANtrcity Web app desktop](/assets/images/pve-ui-santricity-14-desktop-ui.png)

The app is obviously not well tested and may be brittle. It takes over 30 seconds to enumerate volumes in removal workflows, because the app is stateless. The slowness makes it less likely to break, but if you have over 100 datastores, it may take minutes to get response and for such use cases I'd recommend SANmox TUI or own automation.

I don't have a lab to extensively test SANmox Web UI, so while failures are possible, the app behaves conservatively and won't list unencumbered volumes. Ultimately, the PVE admin has the responsibility to prepare volumes for removal and the Web app at no point deals with volumes that are supposed to contain any data; they're either new and empty, or empty and ready for removal.

Because passwordless SSH is required, PVE hosts need to allow incoming SSH to the IP/FQDN of the Web app. Be sure to limit access to that one host only.

## Conclusion 

PVE/SANtricity Web UI lets you overcome the issue with lacking NVMe/RoE support from a Web app. It's not the only way, but just "yet another" way.

![PVE/SANtricity Web app](/assets/images/pve-ui-santricity-00.png)

SANmox Web UI is meant only for `santricity_lvm` with NVMe/RoCE, which also means Shared LVM datastores only.

If you use a PVE-supported protocol, you don't need it, although you're welcome to modify it for iSCSI or whatever other protocol (Infiniband?).

It's not meant to be a production app at release, but a template for the half a dozen folks out there who will take the source code and do something with it. I wanted to get something promising into the hands of the few people who know what to do with this.

The other important outcome is that this same Web app needs only small modifications to work with other hypervisors, too. And because [all methods from my Python Client library for SANtricity](/2026/12/04/santricity-client-nodejs.html) can be used in that stack, it's a big win for [Reautomating E-Series](/2025/12/22/reautomating-eseries) although this app doesn't use that NodeJS client.

The app will be posted to Github and listed on the Projects page.
