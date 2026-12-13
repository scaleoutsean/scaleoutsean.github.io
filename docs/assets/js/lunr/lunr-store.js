var store = [{
        "title": "solid-rancher",
        "excerpt":"solid-rancher is a Github repo I created to organize and enrich information related to Rancher on SolidFire (and NetApp HCI in general). A non-mission is to substitute or duplicate information from the official documentation (whether from Rancher or from NetApp). Like with other repos I maintain, the idea is to...","categories": ["projects","solidfire"],
        "tags": ["hci","kubernetes","netapp","rancher","solidfire"],
        "url": "/2020/11/16/solid-rancher.html",
        "teaser": null
      },{
        "title": "Muddying the gh-pages waters",
        "excerpt":"I’ve done my fair share of googling and was surprised to see there are so many complex ways to use Github pages. As a person supposed to solve problems, I can’t say I like that there are so many ways to serve static pages and at the same time I’ve...","categories": ["random"],
        "tags": ["github"],
        "url": "/2020/11/17/muddying-gh-page-waters.html",
        "teaser": null
      },{
        "title": "Deploying Rancher Worker VMs to NetApp HCI with VMware VSS",
        "excerpt":"Earlier this week I spotted the advice to not select a VM host when deploying Rancher worker VMs to a vSphere environment where DRS is enabled, because “DRS is smarter than you.” That’s almost certainly true - especially in the mid and long term - but at the moment of...","categories": ["kubernetes","virtualization"],
        "tags": ["kubernetes","netapp","rancher","solidfire"],
        "url": "/2020/11/20/rancher-and-drs.html",
        "teaser": null
      },{
        "title": "Dark Mode for NetApp HCI and SolidFire",
        "excerpt":"NetApp HCI, SolidFire, eSDS Web UI The above image is SolidFire v12.0 viewed from Firefox and Dark Reader. There’s another open source browser extension called Dark Mode. Both are available for Firefox, Chrome, and Edge. Element Plug-in for VMware vCenter (aka VCP) It too works well (evaluated with Dark Mode,...","categories": ["solidfire"],
        "tags": ["dark mode","netapp","solidfire"],
        "url": "/2020/11/20/solidfire-netapp-hci-dark-mode.html",
        "teaser": null
      },{
        "title": "Helpful waste of time",
        "excerpt":"Introduction Update 1 (2023/08/30) Update 2 (2025/05/03) Update 3 (2025/06/07) FAQs Introduction When dealing with input that consists of unweildy TLS certificates Postman can helpfully hint at potential JSON validity problems and save you time. I’m sure some other tools are like that as well. With such help, instead of...","categories": ["random"],
        "tags": ["certificate","postman","solidfire"],
        "url": "/2020/11/24/scary-bs-postman-ssl-certs.html",
        "teaser": null
      },{
        "title": "SolidFire Provider for Terraform",
        "excerpt":"The Provider is now available from the official Terraform registry. This means we no longer need to download and build it manually. It is also easy to use it from Terraform scripts because it is deployed automatically like other providers available from the registry. For now it can manage (create,...","categories": ["solidfire","automation"],
        "tags": ["devops","netapp","plugin","provider","solidfire","terraform"],
        "url": "/2020/11/26/solidfire-terraform-provider.html",
        "teaser": null
      },{
        "title": "SolidFire mNode and HCC Log Fowarding",
        "excerpt":"SolidFire Management Node (aka mNode) is a VM that runs Hybrid Cloud Services (various “management stuff”.) Let’s say we wanted to collect and analyze those logs. How could we get the logs out the smart way? Before we begin, we need to know what we’re dealing with. As of today,...","categories": ["solidfire","automation"],
        "tags": ["hcc","hci","log","logging","netapp","solidfire"],
        "url": "/2020/11/27/solidfire-mnode-hcc-log-forwarding.html",
        "teaser": null
      },{
        "title": "Set Temporary Storage QoS Policy for SolidFire Volume",
        "excerpt":"Say we have a Volume ID 321 with a storage QoS Policy ID 5, and need to run a temporary job that would benefit from a different Storage QoS Policy (higher or lower, it doesn’t matter). With PowerShell we’d normally use Get-SFVolume to get current QoS settings (could be a...","categories": ["automation"],
        "tags": ["devops","netapp","powershell","qos","solidfire"],
        "url": "/2020/11/28/powershell-set-sfqosexception.html",
        "teaser": null
      },{
        "title": "How much slower is iSCSI vs. Fibre Channel",
        "excerpt":"If you search for “iSCSI vs FC performance” it’s not easy to find a recent like-for-like comparison from enterprise vendors. I’ve been puzzled by this and I have some theories as to why, but regardless - the fact is there aren’t that many comparisons out there. Last time I looked...","categories": ["storage"],
        "tags": ["e-series","eseries","fc","fibre channel","iscsi","netapp","performance"],
        "url": "/2020/12/05/iscsi-vs-fibre-channel-fc-performance.html",
        "teaser": null
      },{
        "title": "Get NetApp Hybrid Cloud Control logs via the HCC API",
        "excerpt":"Hybrid Cloud Control (HCC) is a group of services - management plane, if you will - for out-of-band management of NetApp HCI, SolidFire and eSDS. Currently it’s a bunch of containers that runs in a VM commonly called mNode (short for Management Node). NOTICE: all credentials and tokens on this...","categories": ["automation"],
        "tags": ["api","hcc","hci","netapp","powershell","python","solidfire"],
        "url": "/2020/12/08/get-bearer-token-for-netapp-hci-hybrid-cloud-control-logs.html",
        "teaser": null
      },{
        "title": "Rancher Kubernetes Layer-7 NLB/Ingress with NGINX Plus and Let's Encrypt",
        "excerpt":"NOTICE: any and all credentials and tokens on this page are samples, not leaked. tl;dr Introduction and requirements Resources Deploy Linux VM and N+ Create DNS entries, get TLS certificates, configure NGINX Prepare DNS and open public firewall (port TCP/443) TLS with Let’s Encrypt Install Rancher Servers Configure N+ Upstream...","categories": ["kubernetes"],
        "tags": ["f5","ingress","kubernetes","netapp","nginx","rancher","solidfire"],
        "url": "/2020/12/14/netapp-hci-rancher-ingress-nginx-plus-lets-encrypt.html",
        "teaser": null
      },{
        "title": "SolidFire PowerShell Tools, Python CLI and SDK pip packages v1.7",
        "excerpt":"This is a nice Christmas present as far as I am concerned, because it’s been a while since SolidFire PowerShell tools, sfcli and their respective SDKs v1.5 have been released. Those of you who use them don’t need any instructions, but those who are curious can glance at the post...","categories": ["automation"],
        "tags": ["devops","netapp","powershell","python","solidfire"],
        "url": "/2020/12/19/solidfire-powershell-python-cli-sdk-1.7.html",
        "teaser": null
      },{
        "title": "Protect your Kubernetes with Kasten and SolidFire",
        "excerpt":"Rancher and other Kubernetes users want to protect their applications and data. NetApp HCI and its underlying SolidFire storage are used by NetApp Trident to provide a CSI-compatible API to Kubernetes-based orchestrators. Kubernetes CSI Snapshots NetApp Trident lets Kuberntes users take snapshots and import existing volumes to Kubernetes. In order...","categories": ["kubernetes"],
        "tags": ["backup","data protection","k10","kanister","kasten","netapp","solidfire","trident"],
        "url": "/2020/12/21/kasten-rancher-netapp-hci-solidfire-k8s-backup.html",
        "teaser": null
      },{
        "title": "Adapter, network and VLAN isolation on NetApp HCI",
        "excerpt":"This comes up every so often: Somebody out there (such and such team or person isn’t comfy with virtual switches or VLANs, etc.) wants to physically or virtually segregate networks People take the easy way out and isolate less than they think they should, and need to reconfigure after the...","categories": ["virtualization"],
        "tags": ["hci","netapp","networking","solidfire","vlan","vmware","vsphere"],
        "url": "/2020/12/24/netapp-hci-network-segregation.html",
        "teaser": null
      },{
        "title": "DiskSpd performance from NetApp HCI VM to EF280",
        "excerpt":"Summary Why test EF280 performance from a VM VMFS vs. Raw Devices Manageability and iSCSI Cost of an All Flash backup tier Reference Appendix: Configuration and DiskSpd logs NTFS striped over two VMDK/Datastores ReFS on Raw Device ReFS Striped across four Raw Devices Summary VM running on a NetApp HCI...","categories": ["virtualization","storage"],
        "tags": ["benchmark","diskspd","e-series","eseries","netapp","performance","solidfire","veeam"],
        "url": "/2020/12/30/netapp-hci-ef280-diskspd-for-backup.html",
        "teaser": null
      },{
        "title": "BeeGFS on NetApp HCI with EF280 for high-speed VM file sharing",
        "excerpt":"Summary Why and when run BeeGFS in NetApp HCI VMs Aren’t shared file systems complex to deploy and manage How do automation and virtualization help Performance Considerations What next References Update (Jan 05, 2021) Summary If you need fast sequential access from NetApp HCI VMs to a shared data pool...","categories": ["virtualization"],
        "tags": ["beegfs","e-series","eseries","hci","netapp","performance","solidfire"],
        "url": "/2020/12/31/beegfs-on-netapp-hci-and-ef-series.html",
        "teaser": null
      },{
        "title": "Virtualized Splunk on NetApp HCI and EF Series iSCSI storage",
        "excerpt":"Things are getting interesting Does EF-Series for Splunk on NetApp HCI make sense How does it work How does that compare with other HCI Can we get to the point and see those bonnie++ results How hard is it to manage NetApp HCI-attached E/EF-Series iSCSI arrays This comparison doesn’t apply...","categories": ["virtualization","analytics"],
        "tags": ["e-series","eseries","iscsi","netapp","solidfire","splunk","vm"],
        "url": "/2020/12/31/virtualized-splunk-on-netapp-hci-and-ef-series.html",
        "teaser": null
      },{
        "title": "Elasticsearch on NetApp HCI H615C with EF-Series EF280",
        "excerpt":"Summary Test results Configuration Elasticsearch data protection with EF-Series Workload description Performance-related observations Client Elastisearch VMs Network EF280 storage performance HCI H615C vs H410C, Bare Metal vs VMs NetApp HCI server-to-EF-Series array ratio Management OS (VM) deployment Elasticsearch deployment Storage management Monitoring Advantage of disaggregated HCI Summary In this post...","categories": ["virtualization"],
        "tags": ["e-series","elasticsearch","elk","eseries","hci","monitoring","netapp","visualization"],
        "url": "/2021/01/04/elasticsearch-on-netapp-h615c-ef280.html",
        "teaser": null
      },{
        "title": "StorageGRID SDS for Splunk Smartstore on NetApp HCI, EF-Series",
        "excerpt":"If you’d like to deploy Splunk SmartStore with NetApp StorageGRID object storage but also want to “start small”, you can consider using smaller StorageGRID appliances or deploy StorageGRID as virtual machines. Which one is better? Both are great. Which one is better for you depends on your current, and (expected)...","categories": ["virtualization","analytics"],
        "tags": ["e-series","eseries","hci","monitoring","netapp","smartstore","splunk","storagegrid","visualization"],
        "url": "/2021/01/15/netapp-hci-storagegrid-splunk-smartstore-on-efseries.html",
        "teaser": null
      },{
        "title": "StorageGRID object versioning",
        "excerpt":"“There’s no documentation” is different from “there are no copy-paste examples”. The StorageGRID documentation has no (or has very few) S3 API copy-paste examples because StorageGRID follows the Amazon S3 API and the only thing the StorageGRID documentation needs to say is to inform the user if something is implemented,...","categories": ["storage"],
        "tags": ["api","netapp","object versioning","s3","storagegrid"],
        "url": "/2021/01/19/storagegrid-versioning-example.html",
        "teaser": null
      },{
        "title": "Splunk sizing with shared core HCI vendors",
        "excerpt":"In recent weeks I’ve done a fair amount of reading about log management solutions, and I have to say the quality of technical material related to Splunk and Elasticsearch from mainstream vendors is not very good. Shared-core HCI vendors are worst because not one ever tells you what you’re overpaying...","categories": ["analytics","storage"],
        "tags": ["nutanix","performance","sizing","splunk"],
        "url": "/2021/01/21/splunk-sizing-with-dellemc-and-nutanix.html",
        "teaser": null
      },{
        "title": "NetApp HCI with Cloud Backup Service",
        "excerpt":"NetApp Cloud Backup Service backs up your ONTAP data to your Object Storage bucket located in the cloud (Amazon, Azure, Google Cloud). Can NetApp HCI use that service? Indirectly, it can. It is possible to use it directly, too, by leveraging the included ONTAP Select, but as we shall see...","categories": ["virtualization"],
        "tags": ["cbs","cloud backup","cloud backup service","data protection","hci","netapp","ontap","ontap select"],
        "url": "/2021/01/27/netapp-hci-cloud-backup-service.html",
        "teaser": null
      },{
        "title": "Get Rancher Kubernetes deployment log for on NetApp HCI mNode",
        "excerpt":"NOTICE: any and all credentials and tokens on this page are samples, not leaked. As I explained in the lengthy post related to mNode/HCC logs, mNode documentation is misleading in several places and in this particular case service name you need to provide isn’t really a service name: my HCI...","categories": ["virtualization","kubernetes"],
        "tags": ["hci","kubernetes","netapp","rancher"],
        "url": "/2021/01/29/get-rancher-deployment-log-from-netapp-hci-hcc.html",
        "teaser": null
      },{
        "title": "Backup Rancher cluster configuration to NetApp StorageGRID",
        "excerpt":"NOTICE: any and all credentials and tokens on this page are samples, not leaked. Summary Backup and restore etcd configuration in Rancher on NetApp HCI Prepare a bucket Use it when deploying a cluster View your backups with an S3 browser Restore a cluster configuration backup Object storage organization What...","categories": ["kubernetes"],
        "tags": ["backup","data protection","kubernetes","rancher","s3","storagegrid"],
        "url": "/2021/02/01/backup-rancher-on-hci-to-storagegrid-s3.html",
        "teaser": null
      },{
        "title": "Install NetApp Trident v21.01 with Helm v3, SolidFire",
        "excerpt":"NOTICE: any and all credentials and tokens on this page are samples, not leaked. NetApp Trident v21.01.01 supports Helm. This makes Trident easier to install, especially if you have multiple clusters or stand up and destroy clusters on a regular basis. Download Trident from Github, decompress and change directory to...","categories": ["kubernetes","solidfire"],
        "tags": ["helm","kubernetes","netapp","solidfire","trident"],
        "url": "/2021/02/02/trident-21.01-install-with-helm-on-netapp-hci.html",
        "teaser": null
      },{
        "title": "Use Velero with NetApp StorageGRID Object Storage",
        "excerpt":"tldr Q: Can StorageGRID be used as an S3 provider for Velero? A: Looks like it. Set things up ubuntu@helmetsky:~$ ./trident-installer/tridentctl get backend -n trident +--------------------------+----------------+--------------------------------------+--------+---------+ | NAME | STORAGE DRIVER | UUID | STATE | VOLUMES | +--------------------------+----------------+--------------------------------------+--------+---------+ | solidfire_192.168.103.30 | solidfire-san | e656fa37-ee5a-4b23-95f4-07482e2c6e5b | online | 0 |...","categories": ["virtualization"],
        "tags": ["backup","data protection","netapp","s3","storagegrid","velero"],
        "url": "/2021/02/02/use-velero-with-netapp-storagegrid.html",
        "teaser": null
      },{
        "title": "Use SolidFire PowerShell Tools to find low efficiency volumes",
        "excerpt":"NetApp Hybrid Cloud Control (HCC) lets you access volume details to a slightly greater detail than the SolidFire Web UI. One additional detail that we are interested about is volume (storage utilization) efficiency. You can use this information to identify poorly utilized volumes (again, in terms of storage efficiency, not...","categories": ["automation","solidfire"],
        "tags": ["devops","powershell","storage efficiency"],
        "url": "/2021/02/05/get-solidfire-volume-efficiency-with-powershell.html",
        "teaser": null
      },{
        "title": "Use Velero CSI Plugin with NetApp SolidFire and NetApp Trident 21.01",
        "excerpt":"tldr Using CSI Plugin (currently still in beta) Velero v1.5.3 can help protect Kubernetes apps and data on NetApp HCI or SolidFire (meaning, it can schedule and take Trident/SolidFire snapshots as well as backup application settings and data to a S3-compatible provider such as NetApp StorageGRID). Since this support is...","categories": ["kubernetes","solidfire"],
        "tags": ["backup","csi","data protection","solidfire","trident","velero"],
        "url": "/2021/02/08/use-velero-with-netapp-solidfire-and-trident-csi.html",
        "teaser": null
      },{
        "title": "StorageGRID as Cloud Storage (S3) Provider for Kasten K10",
        "excerpt":"Previously I blogged about using Kasten with NetApp HCI and SolidFire, but I did not have time to examine another NetApp storage integration, namely that of NetApp StorageGRID which can be used as a Cloud Provider in Kasten K10. It’s extremely easy to set it up: in Kasten K10 Web...","categories": ["kubernetes"],
        "tags": ["backup","data protection","kasten","s3","storagegrid"],
        "url": "/2021/02/09/kasten-netapp-storagegrid-cloud-storage-s3-provider.html",
        "teaser": null
      },{
        "title": "NetApp SolidFire, Kasten K10, Kubernetes",
        "excerpt":"NOTICE: any and all credentials and tokens on this page are samples, not leaked. Introduction Improve storage management and data protection in a Kubernetes environment NetApp SolidFire NetApp Trident CSI Kasten by Veeam NetApp StorageGRID Data protection with Kasten in a NetApp HCI or SolidFire environment SolidFire QoS performance policies...","categories": ["kubernetes","solidfire"],
        "tags": ["backup","data protection","kasten","kubernetes","s3","solidfire"],
        "url": "/2021/02/12/kasten-solidfire-trident.html",
        "teaser": null
      },{
        "title": "Use StorageGRID for private container registry",
        "excerpt":"Docker Registry This post needs a refresh, but the tldr of it is: you need to work by Docker docs and use StorageGRID values like so: - regionendpoint: https://s3.dot.org:8443 # StorageGRID S3 API endpoint - bucket: docker-registry # create it beforehand, secure with S3 ACLs - secure: true # use...","categories": ["containers"],
        "tags": ["container registry","docker","netapp","registry","s3","storagegrid"],
        "url": "/2021/02/17/storagegrid-s3-private-container-registry.html",
        "teaser": null
      },{
        "title": "Limit CSI provisioner's blast radius for ONTAP storage",
        "excerpt":"Problem Solutions Demo Problem “We’d like to automate, but we don’t expose storage management interface to workload nodes”. Solutions There are several. For the maximum security in management, don’t use CSI. Provision manually. Problem solved! There’s no dynamic storage provisioning, that’s true, but you could automate out-of-band with Ansible and...","categories": ["kubernetes","storage"],
        "tags": ["csi","ontap","trident"],
        "url": "/2021/02/20/trident-csi-ontap-management-isolation.html",
        "teaser": null
      },{
        "title": "NetApp Trident v21.01.1 on Linux/ARM64 with SolidFire iSCSI storage",
        "excerpt":"Intro Build \\\u0026amp; Deploy What about s390x, ppc64le and other architectures Next steps Version info Notes on linux/s390x (Feb 25, 2021) Intro NetApp Trident is open source dynamic storage provisioner for CSI-compatible platforms such as Docker and Kubernetes. Currently it supports the x86_64 platform but - as we shall soon...","categories": ["kubernetes","storage"],
        "tags": ["arm64","csi","netapp","solidfire","trident"],
        "url": "/2021/02/24/netapp-trident-on-arm64.html",
        "teaser": null
      },{
        "title": "NetApp StorageGRID for Vertica EON Mode",
        "excerpt":"WTF is EON Mode What do I need to do to get Vertica EON Mode work with StorageGRID TLS certificate for HTTPS IP address for S3 API endpoint S3 bucket and region name Configuration details for Object Storage Backup to S3 Export data to S3 StorageGRID sizing for performance and...","categories": ["analytics"],
        "tags": ["database","netapp","s3","storagegrid","vertica"],
        "url": "/2021/02/27/storagegrid-s3-as-vertica-communal-storage.html",
        "teaser": null
      },{
        "title": "Announcing HCICollector v0.7",
        "excerpt":"What’s new in HCICollector v0.7 Improvements Setbacks What’s next for HCICollector Unsolvable NetApp Trident Download HCICollector What’s new in HCICollector v0.7 Updates: base images, SolidFire SDK, Grafana, and more sfcollector: this is the Python script that takes care of SolidFire-related metrics. Updated SolidFire SDK for Python which supports latest and...","categories": ["projects","solidfire"],
        "tags": ["api","hci","hcicollector","monitoring","python","solidfire","visualization"],
        "url": "/2021/03/08/hcicollector-v0.7.html",
        "teaser": null
      },{
        "title": "Get started with solidfire-exporter",
        "excerpt":"NOTICE: any and all credentials and tokens on this page are samples, not leaked. In yesterday’s post about HCICollector v0.7 I mentioned solidfire-exporter. Here’s how to get started with it without Kubernetes and Docker in under 2 minutes. You can read the project’s README file to the same effect, but...","categories": ["projects","solidfire"],
        "tags": ["api","exporter","hci","monitoring","prometheus","python","solidfire","solidfire-exporter","visualization"],
        "url": "/2021/03/09/get-started-with-solidfire-exporter.html",
        "teaser": null
      },{
        "title": "Kubernetes failover and failback with Trident CSI and SolidFire",
        "excerpt":"UPDATE Summary Introduction Comparison between PV Patching and Trident Volume Import approach Why only Scenario 1 Failover (PROD=\u0026gt;DR) Steps to failover a SolidFire cluster Configure Kubernetes and Trident CSI for the SolidFire cluster PROD Notes about restoring workloads on the remote SolidFire cluster Steps to configure SolidFire volume replication in...","categories": ["kubernetes","automation","storage"],
        "tags": ["bc","dr","netapp","solidfire","trident"],
        "url": "/2021/03/20/kubernetes-solidfire-failover-failback.html",
        "teaser": null
      },{
        "title": "Hardware monitoring of NetApp HCI compute nodes for dark sites",
        "excerpt":"NetApp HCI compute nodes are normally monitored from mNode, which is a VM that fetches events from both storage and compute nodes. But if your environment is disconnected from the Internet, you can enable SNMP and send email alerts as with any standard server with management controller. My preferred approach...","categories": ["virtualization","solidfire"],
        "tags": ["hci","hcicollector","monitoring","netapp","python","solidfire","visualization"],
        "url": "/2021/03/24/netapp-hci-compute-node-local-hardware-monitoring.html",
        "teaser": null
      },{
        "title": "Testing Edge-to-DC using Photon IoT and ONTAP",
        "excerpt":"Introduction What does it do Storing and protecting your IoT data Object Stores for Photon IoT C2C (Cloud to Container) How to process IoT data uploaded to the cloud? Restore Photon IoT snapshots to ONTAP in the cloud or on-premises Copy Photon IoT data to other systems in the cloud...","categories": ["random"],
        "tags": ["arm64","edge","netapp","ontap","photon iot","trident"],
        "url": "/2021/03/27/photon-ontap-on-arm64-iot-edge.html",
        "teaser": null
      },{
        "title": "NetApp SolidFire and Trident CSI failover automation with Powershell",
        "excerpt":"While experimenting with SolidFire and Trident CSI failover for Kubernetes, I came across a challenge: SolidFire Tools for Powershell provide unbeatable convenience and ease of SolidFire automation, but tridentctl, kubectl and the rest of Linux shell commands are not easy to use from Powershell, while using two shells results in...","categories": ["containers","kubernetes","automation","solidfire"],
        "tags": ["kubernetes","netapp","powershell","solidfire","trident"],
        "url": "/2021/03/28/manage-netapp-trident-with-powershell.html",
        "teaser": null
      },{
        "title": "GA of SolidFire 12.3",
        "excerpt":"Snapshot queue and serialization FIFO snapshot queue allows you to ensure that snapshots are replicated in predictable order. If you decide to use this feature, when you create a volume you can decide the minimum and maximum number of FIFO snapshot slots that should be reserved. When the FIFO snapshot...","categories": ["storage"],
        "tags": ["netapp","solidfire"],
        "url": "/2021/04/20/solidfire-12.3.html",
        "teaser": null
      },{
        "title": "Backup SolidFire volumes to S3-compatible storage",
        "excerpt":"NOTICE: any and all credentials and tokens on this page are samples, not leaked. What it is (and isn’t) and when to use it How it works Buckets, (sub)directories, nametags Restore from S3 Automating SolidFire Backup to S3 Backup using the API, PowerShell or Python Note on range setting Using...","categories": ["automation","solidfire"],
        "tags": ["api","backup","data protection","netapp","s3","solidfire"],
        "url": "/2021/04/21/solidfire-backup-to-s3.html",
        "teaser": null
      },{
        "title": "SolidFire, KVM, Duplicati and S3 Object Storage",
        "excerpt":"In the previous post I explained how SolidFire’s built-in backup/restore to/from S3 works and how we can automate it. This post is about doing less automation and more integration. Why For niche data protection use cases we can take advantage of the friendly SolidFire API features as well as various...","categories": ["virtualization","containers"],
        "tags": ["backup","data protection","duplicati","kvm","netapp","s3","solidfire"],
        "url": "/2021/04/22/solidfire-kvm-duplicati-and-backup-to-s3.html",
        "teaser": null
      },{
        "title": "StorageGRID with CloudMirror - replication to S3-compatible bucket",
        "excerpt":"What When CloudMirror is properly configured, StorageGRID places changes into a queue and copies modified objects to a remote S3 bucket. This remote bucket can be AWS S3, another StorageGRID or some other object store that adheres to the S3 API. Why If you need a persistent copy of your...","categories": ["analytics","cloud"],
        "tags": ["cloud mirror","cloud sync","cloudsync","netapp","replication","s3","storagegrid","sync"],
        "url": "/2021/04/29/storagegrid-cloudmirror-async-replication-to-remote-s3-bucket.html",
        "teaser": null
      },{
        "title": "GA of NetApp Trident v21.04",
        "excerpt":"What Upgrade procedure Before Out with the old, in with the new Verify success Trident for ARM64 and other non-AMD64 architectures What NetApp Trident v21.04 was released yesterday. Notable Kubernetes-related enhancements: Added recreate strategy in Trident Operator deployment Added an images sub-command to tridentctl to display the container images required...","categories": ["containers","kubernetes"],
        "tags": ["csi","docker","netapp","trident"],
        "url": "/2021/05/01/netapp-trident-21.04-released.html",
        "teaser": null
      },{
        "title": "Mirantis Kubernetes Engine 3.4 with NetApp SolidFire 12.2",
        "excerpt":"NOTICE: any and all credentials and tokens on this page are samples, not leaked. Yesterday I realized that NetApp Trident v21.04 introduced support for Mirantis Kubernetes Engine (MKE). In the past NetApp Trident and SolidFire couldn’t work with Docker EE so I was curious if this change that would give...","categories": ["kubernetes","solidfire"],
        "tags": ["mirantis","netapp","solidfire","trident"],
        "url": "/2021/05/02/mirantis-mke-netapp-trident-solidfire.html",
        "teaser": null
      },{
        "title": "SolidFire Maintenance Mode",
        "excerpt":"Maintenance Mode is a relatively new SolidFire feature that takes a node in and out of the neutral. In other words, it nicely moves a node’s services to remaining cluster nodes, making servicing less disruptive to iSCSI clients, and makes it eligible for service scheduling when node leaves Maintenance Mode...","categories": ["automation","solidfire"],
        "tags": ["api","hcc","hci","netapp","solidfire"],
        "url": "/2021/05/06/using-solidfire-maintenancemode.html",
        "teaser": null
      },{
        "title": "SolidBackup for SolidFire Data Protection in Hybrid Cloud",
        "excerpt":"NOTICE: any and all credentials and tokens on this page are samples, not leaked. Introduction First attempt Backup and Restore in KVM environments Data Migration Do we really want DIY approaches to protect our data Second attempt Create configuration and keep Src \u0026amp; Dst (Clone) volumes in sync Backup to...","categories": ["automation"],
        "tags": [],
        "url": "/2021/05/08/revisiting-solidbackup.html",
        "teaser": null
      },{
        "title": "Monitor SolidFire Network with SolidFire-Exporter, Prometheus and Grafana",
        "excerpt":"In the first solidfire-exporter post I went through the first two steps required to gather SolidFire (or NetApp HCI) data and get it into Prometheus. I also said I’ll write additional posts as I find time and opportunity. In this post I’ll describe additional steps related to a practical requirement...","categories": ["projects","solidfire"],
        "tags": ["monitoring","netapp","prometheus","solidfire","visualization"],
        "url": "/2021/05/19/solidfire-exporter-monitor-solidfire-network-interfaces-with-prometheus-and-grafana.html",
        "teaser": null
      },{
        "title": "Get Trident's SolidFire metrics from outside Kubernetes",
        "excerpt":"If I had a SolidFire array in a VM and container environment (which I do), I’d prefer to run Prometheus and Grafana in VMs, rather than cram the monitoring into Kubernetes. If you have that kind of a setup, you might prefer the same. Now, since newer releases of Trident...","categories": ["containers","kubernetes"],
        "tags": ["csi","netapp","solidfire","trident"],
        "url": "/2021/05/25/external-access-to-netapp-trident-solidfire-metrics.html",
        "teaser": null
      },{
        "title": "Does SolidFire support Availability Zones",
        "excerpt":"SolidFire Double Helix As most of you know, up to the current version (12.3) SolidFire protects its data with Helix, which aims to make and maintain 2 replicas of each block. Some vendors call this approach RF2 (some implementations may maintain copies of segments or “chunks” of blocks). When making...","categories": ["storage","solidfire"],
        "tags": ["az","failure domain","ha","netapp","pd","protection domain","solidfire"],
        "url": "/2021/06/08/solidfire-availability-zones.html",
        "teaser": null
      },{
        "title": "Role of SolidFire networks in SolidFire storage replication",
        "excerpt":"Everyone should get the hard-to-find TR-4741 (NetApp Element Software Remote Replication), but to answer the simple question: “all of the above”. Management network is used for management traffic Storage (iSCSI) network is used for storage traffic (including storage replication traffic) Similarly to what I did in this post, I configured...","categories": ["solidfire"],
        "tags": ["management","mvip","netapp","networking","solidfire","svip"],
        "url": "/2021/06/08/solidfire-networks-used-for-storage-replication.html",
        "teaser": null
      },{
        "title": "SolidBackup with alternative backup clients",
        "excerpt":"As I mentioned in one of previous posts on the topic of SolidBackup, we first use SolidSync to sync SolidFire Source volume(s) to Clone volume(s), and then SolidBackup generates scripts to run backup off those Clone volume(s). The first example I shared uses Restic, but it can be anything you...","categories": ["automation","projects"],
        "tags": ["backup","data protection","duplicacy","duplicati","kopia","netapp","rclone","restic","s3","solidfire"],
        "url": "/2021/06/18/solidbackup-with-alternative-backup-clients.html",
        "teaser": null
      },{
        "title": "Maximum parallelization of SolidFire Backup and Volume Copy/Clone jobs",
        "excerpt":"SolidFire can backup volumes to S3-compatible Object Storage. How to do it in parallel, I wrote about here. Volume cloning and copying is a similar type of background job, and those can also be executed in parallel. We get to use this in automation, for example when you need to...","categories": ["automation","solidfire"],
        "tags": ["backup","data protection","devops","netapp","powershell","restore","solidfire"],
        "url": "/2021/06/22/solidfire-backup-and-cloning-with-per-storage-node-queues.html",
        "teaser": null
      },{
        "title": "Faster initialization, rebalancing with DDP on NetApp E-Series",
        "excerpt":"RAID 6 vs DDP DDP expansion Disk media refresh with DDP pools Demo RAID 6 vs DDP Here I explained how Dynamic Disk Pools (DDP) work and how they differ from traditional RAID6 (or RAID5) data protection. Recently I had a query about the need for DDP for which I...","categories": ["storage"],
        "tags": ["ddp","e-series","eseries","netapp"],
        "url": "/2021/07/06/e-series-ddp-expansion-and-rebalancing.html",
        "teaser": null
      },{
        "title": "Data Path in SolidFire clusters with Protection Domains",
        "excerpt":"In the post that compares SolidFire Protection Domains with Availability Zones I had this illustration of network connectivity among SolidFire v12 cluster nodes and between SolidFire and iSCSI clients. Sometimes one wonders if it’d be better if clients had some intelligence about storage layout. In this post I explain why...","categories": ["solidfire","storage"],
        "tags": ["iscsi","netapp","networking","solidfire"],
        "url": "/2021/07/06/solidfire-protection-domains-data-path.html",
        "teaser": null
      },{
        "title": "SolidFire Support Bundle Log with Automation, OneCollect",
        "excerpt":"NOTICE: any and all credentials and tokens on this page are samples, not leaked. I don’t have any first hand information to say this is the case, but I believe that with the increased focus on container workloads and container-packaged SolidFire (NetApp eSDS), SolidFire management has slowly been increasingly containerized...","categories": ["automation","solidfire"],
        "tags": ["log","netapp","onecollect","solidfire"],
        "url": "/2021/07/07/solidfire-onecollect-and-scripted-supportbundle-automation.html",
        "teaser": null
      },{
        "title": "Storage account-level vs. IQN-level CHAP on SolidFire",
        "excerpt":"NOTICE: any and all credentials and tokens on this page are samples, not leaked. Using IQN-level CHAP authentication The Good The Missing Summary Quick refresher on iSCSI authentication with SolidFire: Each SolidFire user account has a password and that combination can be used as CHAP credentials to access an account’s...","categories": ["storage","solidfire"],
        "tags": ["chap","iqn","netapp","security","solidfire"],
        "url": "/2021/07/16/iqn-level-chap-authentiation-on-solidfire.html",
        "teaser": null
      },{
        "title": "Monitor SolidFire with SNMP",
        "excerpt":"NOTICE: any and all credentials and tokens on this page are samples, not leaked. Get SolidFire MIBs What’s in SolidFire MIBs Enable SNMP service on SolidFire cluster SNMP v2 SNMP v3 What to monitor (documentation and reference material) Events and Faults Event Severity in clusterFaultDetails (1.3.6.1.4.1.38091.1.1.5.1.1.10) Event Types (1.3.6.1.4.1.38091.1.1.5.2.1.6) Cluster...","categories": ["storage","solidfire"],
        "tags": ["alerting","monitoring","netapp","snmp","solidfire"],
        "url": "/2021/07/19/solidfire-mib-snmp-monitoring.html",
        "teaser": null
      },{
        "title": "GA of NetApp Trident v21.07",
        "excerpt":"Latest \u0026amp; greatest NetApp Trident is out! Version 21.07 says goodbye to OCP 3.11 (and any and all Kubernetes clusters running versions earlier than v1.17). It also removes support for E-Series back-end. Users can still use Trident v21.04 with E-Series, as well as any other (generic) or specialized drivers such...","categories": ["kubernetes"],
        "tags": ["csi","kubernetes","netapp","trident"],
        "url": "/2021/07/31/netapp-trident-v21.07.html",
        "teaser": null
      },{
        "title": "SGAC v0.1",
        "excerpt":"How it begun Last year I forked a stale community script for StorageGRID audit log analysis and made some improvements to it. In my opinion it was useful and there have been a few downloads, but I don’t know if anyone uses it. What was useful about it? The reason...","categories": ["projects"],
        "tags": ["audit","log","netapp","python","s3","storagegrid","visualization"],
        "url": "/2021/08/09/sgac-storagegrid-audit-log-converter-v0.1.html",
        "teaser": null
      },{
        "title": "SolidFire SNMP v3, Telegraf, Prometheus, Grafana",
        "excerpt":"NOTICE: any and all credentials and tokens on this page are samples, not leaked. Introduction Enable SNMP V3 on SolidFire Install and configure Telegraf Prometheus Grafana Related stuff Conclusion Introduction As you may know, for collection and visualization of SolidFire metrics I recommend SolidFire-Exporter followed by HCICollector. How they (in...","categories": ["solidfire"],
        "tags": ["audit","grafana","monitoring","netapp","prometheus","snmp","solidfire","telegraf","visualization"],
        "url": "/2021/08/13/solidfire-snmp-v3-grafana.html",
        "teaser": null
      },{
        "title": "Copy StorageGRID objects and tags using rclone",
        "excerpt":"Create two buckets, source and destination, a PUT a test object with some junk tags to source/. Copy that object to another bucket using rclone: $ mc ls sgpub/source [2021-08-24 16:14:54 CST] 1.7KiB diff-31-33.txt $ rclone copy --no-update-modtime sgpub:/source/diff-31-33.txt sgpub:/destination/ $ mc ls sgpub/destination [2021-08-24 16:30:37 CST] 1.7KiB diff-31-33.txt $...","categories": ["random"],
        "tags": ["netapp","rclone","s3","storagegrid"],
        "url": "/2021/08/24/rclone-copy-objects-with-storagegrid-tags.html",
        "teaser": null
      },{
        "title": "How to create StorageGRID object path-based ILM rule",
        "excerpt":"Say you have a bucket called junk with “directory tree” (not really but…) several levels deep (junk/lev1/lev2) and want to do some ILM stuff on the stuff in one of those subdirectories. Of course, you’d create a new ILM rule and apply it in a policy. To narrow down potential...","categories": ["storage"],
        "tags": ["ilm","netapp","s3","storagegrid"],
        "url": "/2021/09/06/storagegrid-ilm-rule-for-paths.html",
        "teaser": null
      },{
        "title": "Logical backup vs. storage-assisted backup with Kasten v4 and SolidFire",
        "excerpt":"To answer the question quickly: logical backups make sense. WTF is a K10 logical backup? Logical backups use application-aware backup commands to backup data (and restore, when restoring). K10 uses Kanister which uses Blueprints to define application-specific workflows. “Applications” currently means popular databases: PostgreSQL mySQL MongoDB Elasticsearch There are no...","categories": ["storage","kubernetes"],
        "tags": ["backup","data protection","kasten","netapp","solidfire","trident"],
        "url": "/2021/09/09/kasten-v4-with-solidfire-logical-and-snapshot-assisted-data-protection.html",
        "teaser": null
      },{
        "title": "Using Terraform 1.0.6 with SolidFire 12.3",
        "excerpt":"NOTICE: any and all credentials and tokens on this page are samples, not leaked. NetApp ElementSW Provider, as it’s officially known, is a simple SolidFire integration for Hashicorp Terraform. The provider is an outcome of a SolidFire hackathon project that was “officialized” (published by NetApp) and soon after that became...","categories": ["solidfire","automation"],
        "tags": ["devops","go","netapp","plugin","provider","solidfire","terraform"],
        "url": "/2021/09/18/using-terraform-1-with-solidfire-12.html",
        "teaser": null
      },{
        "title": "Red Hat Quay with NetApp StorageGRID S3 Back End",
        "excerpt":"Create a bucket, say quay, and a set of S3 keys for one of your S3 users to use with this bucket. Pick Amazon S3-compatible storage, enter the required info, validate. (Note: I’ve had several people who picked another type ask my why my blog post “doesn’t work”, so now...","categories": ["containers","kubernetes"],
        "tags": ["container registry","netapp","quay","redhat","registry","s3","storagegrid"],
        "url": "/2021/10/14/storagegrid-s3-with-red-hat-quay.html",
        "teaser": null
      },{
        "title": "SolidFire monitoring with Elasticsearch",
        "excerpt":"Problem Why ELK Log Forwarding with syslog-ng Challenges with SolidFire Log Forwarding Solving Single-Log-Many-Formats Challenge Structured Logs Get Events and Faults Completely from API logs Unstructured Logs Searching Unstructured Logs Status Polling with http_poller SNMP Trap Monitoring Creating Charts and Visualizations Video Demo Conclusion Appendix A: Software Used Appendix B:...","categories": ["solidfire","automation"],
        "tags": ["audit","elasticsearch","elk","log","monitoring","netapp","observability","solidfire"],
        "url": "/2021/10/18/solidfire-syslog-filebeat-logstash-elk-stack.html",
        "teaser": null
      },{
        "title": "SGAC v0.2.1",
        "excerpt":"Some two months ago I rewrote SGAC and released it as v0.1. Github tells me few folks downloaded it but I’ve no idea who and why. I got no contributions and feedback from colleagues either, but as I worked on the SolidFire-ELK post I thought I should use the opportunity...","categories": ["projects"],
        "tags": ["audit","elasticsearch","elk","log","netapp","python","s3","sgac","storagegrid"],
        "url": "/2021/10/20/sgac-storagegrid-audit-log-converter-v0.2.1.html",
        "teaser": null
      },{
        "title": "SolidFire highlights from NetApp INSIGHT 2021",
        "excerpt":"In the case you missed NetApp INSIGHT 2021 and want to catch up with latest SolidFire developments, I recommend to consider some of the following sessions. I can’t reproduce any content without the written permission of NetApp, so no screenshots or verbatim details in this post - sorry! BRK-1096-1 -...","categories": ["solidfire"],
        "tags": ["insight","netapp","solidfire"],
        "url": "/2021/10/24/solidfire-insight-2021.html",
        "teaser": null
      },{
        "title": "Alluxio and StorageGRID",
        "excerpt":"Intro Problem description Proof of Concept Configuration Actions Summary Demo video Intro Some IT people (I wish I could say many, but sadly that’d be untrue) are aware that the state of technology related to global and distributed access has been improving and can have huge benefits in time-to-results, manageability,...","categories": ["analytics","storage"],
        "tags": ["alluxio","cache","caching","hadoop","hdfs","netapp","ram cache","s3","storagegrid"],
        "url": "/2021/11/12/alluxio-storagegrid-s3.html",
        "teaser": null
      },{
        "title": "Alluxio and ONTAP NFS",
        "excerpt":"Intro Configuration for NFS Run test workload with NFS back end Alluxio with ONTAP S3 Demo Intro In the first Alluxio-related post I have a more detailed, generic introduction related to both S3 and NFS, so here I’ll just say that in use cases where we can benefit from Alluxio’s...","categories": ["analytics","storage"],
        "tags": ["alluxio","analytics","caching","hadoop","netapp","ontap","ram cache","s3"],
        "url": "/2021/11/21/alluxio-ontap.html",
        "teaser": null
      },{
        "title": "Replicate volume data from Digital Ocean to SolidFire and back",
        "excerpt":"Digital Ocean is a no-nonsense cloud provider that you’ve probably heard of. SolidFire and Digital Ocean users may sometime want to migrate volume data without using application-level replication. That may involve activities such as Backup \u0026amp; Restore (each action on one side) or offline data synchronization or replication. In this...","categories": ["solidfire","cloud","automation"],
        "tags": ["data protection","digital ocean","netapp","replication","solidfire","sync"],
        "url": "/2021/11/30/digital-ocean-volume-to-solidfire-volume-and-back.html",
        "teaser": null
      },{
        "title": "Flatcar Container Linux with SolidFire iSCSI",
        "excerpt":"NOTICE: any and all credentials and tokens on this page are samples, not leaked. If you’re into containers you’ve probably heard of Flatcar Container Linux, popular community fork of CoreOS. I don’t think any Flatcar Container Linux user would encounter a problem configuring SolidFire (SolidFire configuration for iSCSI clients is...","categories": ["storage","virtualization"],
        "tags": ["coreos","flatcar","iscsi","linux","netapp","solidfire"],
        "url": "/2021/12/07/flatcar-linux-with-solidfire-iscsi.html",
        "teaser": null
      },{
        "title": "Find unused S3 (access) keys and accounts on NetApp StorageGRID",
        "excerpt":"Problem What to do Approach A Delete access key by id Delete access key by displayName Approach B Risks Summary NOTICE: all credentials and tokens on this page are samples, not leaked. Problem Users apply for - or get given by default - an S3 key pair. Then they don’t...","categories": ["storage"],
        "tags": ["netapp","s3","storagegrid"],
        "url": "/2021/12/12/finding-unused-storagegrid-accounts.html",
        "teaser": null
      },{
        "title": "Integrate SolidFire with ServiceNow",
        "excerpt":"This is speculative and I haven’t tried it, but it looks very interesting. Note there’s an official SolidFire plugin on the ServiceNow Web site, but this is about leveraging ELK for a more holistic approach (performance, monitoring, event loging and various correlations that you can derive from SolidFire and other...","categories": ["solidfire"],
        "tags": ["netapp","plugin","servicenow","solidfire"],
        "url": "/2021/12/14/integrate-solidfire-with-servicenow.html",
        "teaser": null
      },{
        "title": "Hadoop Multi-Tiered Read-Write S3 cache Alluxio and NetApp StorageGRID",
        "excerpt":"Introduction Setup Underlay Storage (S3) Multi-tiered S3 Cache Hadoop (MapReduce) Compute Layer Configuration Results Hot Read Cache (including pinned and pre-loaded content) Cold Cache (including free’d and evicted) Observations Related to SSD Cache Benefits and Conclusion Demo NOTICE: all credentials and tokens on this page are samples, not leaked. Introduction...","categories": ["analytics","storage"],
        "tags": ["alluxio","analytics","caching","netapp","ontap","ram cache","storagegrid"],
        "url": "/2021/12/16/hadoop-multi-tiered-s3-read-write-cache.html",
        "teaser": null
      },{
        "title": "Using NetApp SolidFire Hybrid Cloud Control (HCC) API from PowerShell",
        "excerpt":"NOTICE: any and all credentials and tokens on this page are samples, not leaked. In this post I explained how we can interact with Hybrid Cloud Control (HCC). In this - because the first one is a bit Python-focused and some folks couldn’t get PowerShell to work - I’ll explain...","categories": ["automation","solidfire"],
        "tags": ["hcc","hci","netapp","powershell","python","solidfire"],
        "url": "/2021/12/21/netapp-solidfire-hci-hcc-powershell.html",
        "teaser": null
      },{
        "title": "This blog in 2021",
        "excerpt":"Top posts Number one Number two Number three Top referrers Top countries Personal favorites that have and haven’t been written in 2021 solidbackup Structured SolidFire logging MIA Other As noted in About, I use privacy-orientated log analytics which collects some vary basic details about what’s going on here. I don’t...","categories": ["meta","random"],
        "tags": [],
        "url": "/2021/12/22/blog-year-2021.html",
        "teaser": null
      },{
        "title": "Using rclone to copy StorageGRID S3 data to local filesystem",
        "excerpt":"NOTICE: all credentials and tokens on this page are samples, not leaked. Today’s challenge was how to define as little as possible in our rclone configuration file. For some reason, rclone dev(s) decided this had to be hard. I suppose that may be to minimize the user-friendliness shock for rclone...","categories": ["storage"],
        "tags": ["netapp","replication","rsync","storagegrid","sync"],
        "url": "/2021/12/22/rsync-with-storagegrid.html",
        "teaser": null
      },{
        "title": "Minimal Nextcloud 23 with NGINX and SQLite on Ubuntu 22.04",
        "excerpt":"Introduction Problem statement Solution What you need Warning for PHP 8.1 users Install PHP 8.0 Storage for Nextcloud binaries and data NGINX FPM Give it a try End References Introduction In 2021 I’ve been using Docker and Kubernetes more than before, but at the same time I’ve been paying more...","categories": ["random"],
        "tags": ["nextcloud","nginx"],
        "url": "/2021/12/29/nextcloud-nginx.html",
        "teaser": null
      },{
        "title": "Getting SolidFire volume details with Powershell and Python",
        "excerpt":"Just a few examples for those who struggle to get started. Volumes have other properties, of course, but names, IDs and sizes are what most people want to get. Feel free to extract other details as you see fit. It is recommended to create a dedicated read-only cluster admin for...","categories": ["automation","solidfire"],
        "tags": ["api","devops","netapp","powershell","python","solidfire"],
        "url": "/2022/01/01/getting-solidfire-volume-details-python-powershell-api-cli.html",
        "teaser": null
      },{
        "title": "SolidFire and CVE-2021-44228 Apache Log4j Vulnerability",
        "excerpt":"If you haven’t enabled VVOLs on SolidFire (Element, eSDS), i.e. VASA service hasn’t been enabled, there’s no need to do anything. But if you want to patch anyway, you can find the links here. SUST-1210 - for SolidFire v12 to 12.3.1 SUST-1211 - for SolidFire v11.3 to 11.8 If you...","categories": ["solidfire"],
        "tags": ["cve","security"],
        "url": "/2022/01/03/log4j-patch-for-solidfire-element-esds.html",
        "teaser": null
      },{
        "title": "Red Hat Quay with NetApp ONTAP S3",
        "excerpt":"NOTICE: all credentials and tokens on this page are samples, not leaked. Today I realized I’d forgotten to write this post last year… So, how to configure Red Hat Quay with ONTAP S3? Use NetApp OTNAP 9.10.1 or newer Configure ONTAP S3 and create a bucket, account, etc. for Quay....","categories": ["kubernetes","containers"],
        "tags": ["container registry","netapp","ontap","ontap s3","quay","redhat","registry","s3"],
        "url": "/2022/01/17/redhat-quay-with-ontap-s3.html",
        "teaser": null
      },{
        "title": "Getting started with NetApp Cloud Sync API",
        "excerpt":"NOTICE: all credentials and tokens on this page are samples, not leaked. Getting started Short answer Long answer JWT access token (access_token) for NetApp Cloud Central Cloud Sync Account ID from NetApp Cloud Central Random Swagger, Postman and REST rant Next steps This post is the first in a two-post...","categories": ["automation","cloud"],
        "tags": ["api","cloud","cloud sync","cloudsync","netapp"],
        "url": "/2022/01/17/using-netapp-cloudsync-api.html",
        "teaser": null
      },{
        "title": "Using NetApp Cloud Sync API",
        "excerpt":"NOTICE: all credentials and tokens on this page are samples, not leaked. Start using Cloud Sync Deploy Data Broker Set up a relationship and subscribe to Cloud Sync service Sync Reports Unsubscribe Conclusion This post is the second in a two-post series. The first post can be found here and...","categories": ["automation","cloud"],
        "tags": ["api","cloud sync","cloudsync","devops","netapp","sync"],
        "url": "/2022/01/18/using-netapp-cloudsync-api.html",
        "teaser": null
      },{
        "title": "SolidFire v12 Backup and Restore with Wasabi S3",
        "excerpt":"It’s very easy and works as you expected: Create a usable bucket (get region, account, access/secret key pair details and make sure it works from another client) Get S3 API endpoint FQDN for your bucket from the Wasabi help pages Backup (or restore) SolidFire volumes as usual I am in...","categories": ["solidfire"],
        "tags": ["backup","data protection","netapp","s3","solidfire","wasabi"],
        "url": "/2022/01/19/solidfire-backup-restore-wasabi-s3.html",
        "teaser": null
      },{
        "title": "StorageGRID S3 in Public Cloud workflows without Data-at-Rest",
        "excerpt":"This week I heard of a StorageGRID customer who had a query about data processing in the cloud. Probably instinctively, their first idea was to copy data to the cloud. Sometimes that’s okay, another time it’s unavoidable, etc. But in this case it was completely unnecessary (“Because that’s how we’ve...","categories": ["storage","automation"],
        "tags": ["netapp","s3","storagegrid","workflow"],
        "url": "/2022/01/28/storagegrid-hybrid-cloud-processing-without-data-at-rest.html",
        "teaser": null
      },{
        "title": "Configure SNMP on SolidFire cluster using Ansible",
        "excerpt":"NOTICE: all credentials and tokens on this page are samples, not leaked. I mentioned Ansible in my last post and that reminded me that I haven’t written about it for a while. And even in that post I mentioned it only as an example how its use could be avoided...","categories": ["solidfire"],
        "tags": ["ansible","api","monitoring","netapp","snmp","solidfire"],
        "url": "/2022/01/31/configure-snmpv2-on-solidfire-ansible.html",
        "teaser": null
      },{
        "title": "SolidFire RBAC workflow with Ansible",
        "excerpt":"NOTICE: all credentials and tokens on this page are samples, not leaked. Introduction Continuing from my previous post related to Ansible with SolidFire, after I touched that topic I thought to revisit some of the old management challenges or problems and see if I can try and find a nice...","categories": ["automation","solidfire"],
        "tags": ["ansible","api","monitoring","netapp","rbac","redhat","solidfire","workflow"],
        "url": "/2022/02/14/middle-class-rbac-solidfire-ansible.html",
        "teaser": null
      },{
        "title": "Create SolidFire volumes and accounts with Terraform",
        "excerpt":"NOTICE: all credentials and tokens on this page are samples, not leaked. My previous post on Terraform with SolidFire used the updated example from the NetApp ElementSW Provider repo on Github. This post is for folks who’ve tried (or at least reviewed) that approach, so that we can jump straight...","categories": ["automation","solidfire"],
        "tags": ["devops","gitops","go","netapp","plugin","provider","solidfire","terraform"],
        "url": "/2022/02/17/create-maintain-solidfire-volumes-accounts-with-terraform.html",
        "teaser": null
      },{
        "title": "Kubernetes with Cinder CSI on Openstack and SolidFire - Part 1",
        "excerpt":"NOTICE: all credentials and tokens on this page are samples, not leaked. Posts in “Kubernetes with Cinder CSI Plugin on Openstack Yoga/Xena with SolidFire 12.3” series (this post) Kubernetes with Cinder CSI Plugin on Openstack Yoga/Xena with SolidFire 12.3 - Part 1 Kubernetes with Cinder CSI Plugin on Openstack Yoga/Xena...","categories": ["virtualization","kubernetes","solidfire"],
        "tags": ["cinder","csi","driver","netapp","openstack","provisioning","solidfire","xena"],
        "url": "/2022/02/22/openstack-solidfire.html",
        "teaser": null
      },{
        "title": "Fix Trident's expired credentials for Kubernetes API",
        "excerpt":"Today I got this error on Kubernetes v1.23.4 while trying out a Trident CLI command (tridentctl): Error: found the Kubernetes CLI, but it exited with error: Unable to connect to the server: x509: certificate has expired or is not yet valid: current time 2022-03-01T07:51:19Z is after 2022-02-17T05:32:52Z There are many...","categories": ["kubernetes","automation"],
        "tags": ["api","netapp","trident"],
        "url": "/2022/03/01/trident-login-kubernetes.html",
        "teaser": null
      },{
        "title": "Kubernetes with Cinder CSI on Openstack and SolidFire - Part 2",
        "excerpt":"NOTICE: all credentials and tokens on this page are samples, not leaked. Posts in “Kubernetes with Cinder CSI Plugin on Openstack Yoga/Xena with SolidFire 12.3” series Kubernetes with Cinder CSI Plugin on Openstack Yoga/Xena with SolidFire 12.3 - Part 1 (this post) Kubernetes with Cinder CSI Plugin on Openstack Yoga/Xena...","categories": ["virtualization","kubernetes","openstack","solidfire","storage"],
        "tags": [],
        "url": "/2022/03/02/openstack-solidfire-part-2.html",
        "teaser": null
      },{
        "title": "S3 Select and other new features of NetApp StorageGRID 11.6",
        "excerpt":"What’s new in StorageGRID 11.6 S3 Select Example 1: Basic Example 2: Network-efficient log grep Example 3: Brute Force Sizer for SolidFire What you need to know when using StorageGRID S3 Select feature StorageGRID log forwarding Demos What’s new in StorageGRID 11.6 StorageGRID 11.6 just came out and it has...","categories": ["storage","analytics"],
        "tags": [],
        "url": "/2022/03/04/storagegrid-s3-select.html",
        "teaser": null
      },{
        "title": "Elasticsearch 8 with NetApp storage",
        "excerpt":"NOTICE: all credentials and tokens on this page are samples, not leaked. Elasticsearch and NetApp storage systems Sizing and management Precise storage sizing Use cases for “enterprise” storage features Asymmetric configurations To NFS or not to NFS? Object storage (S3 flavor) Install Elasticsearch with iSCSI-backed data store on ONTAP or...","categories": ["storage","containers","analytics"],
        "tags": ["audit","e-series","elasticsearch","elk","eseries","log","logging","netapp","ontap","solidfire","visualization"],
        "url": "/2022/03/06/elastic-elk-stack-on-netapp.html",
        "teaser": null
      },{
        "title": "S3 Select vs. remote SQL access to CSV over FUSE",
        "excerpt":"In a recent post I wrote about S3 Select in StorageGRID 11.6. From that post - and various AWS S3 Select material out there which is pretty abundant - you’ll see that best approach to querying flat files on S3 almost always “depends” on multiple factors. There are many ways...","categories": ["storage","analytics"],
        "tags": ["csv","parquet","s3","sql","sql select","storagegrid"],
        "url": "/2022/03/10/s3-select-vs-remote-csv-over-fuse.html",
        "teaser": null
      },{
        "title": "Check Active IQ connectivity from HCC on SolidFire mNode",
        "excerpt":"One annoyance with Active IQ connectivity from Hybrid Cloud Control for SolidFire/NetApp HCI/eSDS is that it’s not easy to tell what’s going on with it when it doesn’t work. This post is about some basic steps to check its status. First we check if the container is up and running....","categories": ["storage"],
        "tags": ["activeiq","aiq","hcc","hci","netapp","solidfire"],
        "url": "/2022/03/11/solidfire-mnode-active-iq-connectivity.html",
        "teaser": null
      },{
        "title": "VMware Photon 4.0 with SolidFire 12 iSCSI Target",
        "excerpt":"Summary Why Because you may want to connect to SolidFire iSCSI targets from VMware Photon OS. Say, Docker. Potentially Kubernetes as well. How to iSCSI Build iSCSI package from Photon source RPM file for your version, for example here. Unfortunately the Photon documentation isn’t the greatest, so install all Development...","categories": ["virtualization","solidfire"],
        "tags": ["iscsi","netapp","photon","solidfire","vmware","vsphere"],
        "url": "/2022/03/11/vmware-photon-iscsi-solidfire.html",
        "teaser": null
      },{
        "title": "Velero V1.8 with Restic, SolidFire 12.3 and StorageGRID 11.5",
        "excerpt":"NOTICE: all credentials and tokens on this page are samples, not leaked. Introduction Backup and restore Kubernetes application data and metadata to S3 Is this “good enough” or … Using Velero and Restic to backup regular SolidFire volumes Summary Introduction I wrote about Velero \u0026amp; Trident CSI (also about Velero...","categories": ["kubernetes","storage"],
        "tags": ["backup","data protection","netapp","restic","s3","solidfire","storagegrid","velero"],
        "url": "/2022/03/15/velero-18-with-restic-and-trident-2201.html",
        "teaser": null
      },{
        "title": "curl with native JSON support and SolidFire API",
        "excerpt":"NOTICE: all credentials and tokens on this page are samples, not leaked. Until now, using curl with JSON was somewhat complicated. --data [arg] --header \"Content-Type: application/json\" --header \"Accept: application/json\" Because I don’t use it every day, every time I want to compose a JSON-capable curl command, I had to look...","categories": ["automation"],
        "tags": ["api","curl","netapp","solidfire"],
        "url": "/2022/03/17/curl-json-solidfire-api.html",
        "teaser": null
      },{
        "title": "Evaluating ONTAP S3 performance with s3tester",
        "excerpt":"ONTAP has had S3 service for a while now. While ONTAP S3 isn’t meant to take over large and complex S3 workloads in which NetApp StorageGRID excels, it is more than capable of servicing many S3 requirements. People use ONTAP S3 for various purposes, from container registry (Red Hat Quay)...","categories": ["storage"],
        "tags": ["benchmark","netapp","ontap","ontap s3","performance","s3","s3tester"],
        "url": "/2022/03/17/ontap-s3-performance-test.html",
        "teaser": null
      },{
        "title": "Simplify data workflows with Kestra",
        "excerpt":"Introduction Sometimes I blog about storage-specific automation and usually I focus on SolidFire because it… just damn works. I’ve also written several scripts - for backup and whatnot - that showcase how SolidFire makes it easy to automate somewhat complex actions. The SolidFire architecture and developer-friendly API make that possible....","categories": ["automation"],
        "tags": ["kestra","python","workflow"],
        "url": "/2022/03/22/solidfire-storagegrid-data-workflows-kestra.html",
        "teaser": null
      },{
        "title": "HashiCorp Nomad with NetApp SolidFire-backed iSCSI volumes",
        "excerpt":"Introduction Deploy Nomad with SolidFire Host Volumes Backup and restore Backup data from VM with SolidFire-based as Host Volumes Backup data from VM running Docker with dynamically-provisioned SolidFire volumes Backup to S3 and anti-ransomware measures Backup and restore test Host Volumes vs. dynamic provisioning (with and without CSI plugin) Dynamically...","categories": ["storage","automation","containers"],
        "tags": ["docker","hashicorp","iscsi","nomad","solidfire","trident"],
        "url": "/2022/03/23/nomad-solidfire-hostpath-volumes.html",
        "teaser": null
      },{
        "title": "HashiCorp Nomad CSI with NetApp SolidFire and E-Series back-ends",
        "excerpt":"Introduction NetApp E-Series NetApp BeeGFS CSI Other CSI provisioners and non-CSI approaches NetApp SolidFire Cinder CSI Other and non-CSI approaches Summary Introduction This page contains some details about CSI plugins which work with HashiCorp Nomad CSI and NetApp SolidFire and E-Series storage. Note that HashiCorp Nomad v1.3.0 will officially support...","categories": ["automation","storage","containers"],
        "tags": ["beegfs","docker","e-series","netapp","trident"],
        "url": "/2022/03/28/nomad-democratic-csi.html",
        "teaser": null
      },{
        "title": "Manage SolidFire from Jupyter Python or .NET notebooks",
        "excerpt":"NOTICE: any and all credentials and tokens on this page are samples, not leaked. Introduction SolidFire can be managed interactively from both Jupyter (using Python SDK) and .NET (using SolidFire PowerShell module) notebooks. Not everything needs to be interactively managed, but NetApp has the DataOps Toolkit and while unstructured data...","categories": ["automation","storage","solidfire"],
        "tags": ["api","jupyter","netapp","powershell","workflow"],
        "url": "/2022/03/29/manage-solidfire-jupyter-powershell.html",
        "teaser": null
      },{
        "title": "SolidFire capacity and efficiency report generator",
        "excerpt":"NOTICE: any and all credentials and tokens on this page are samples, not leaked. Intro Yesterday I published a sample Jupyter notebook for SolidFire automation and didn’t have the time or will to screw around with tables and charts. But then I spent the entire evening working on it. Couple...","categories": ["solidfire"],
        "tags": ["netapp","powershell","report","solidfire","visualize"],
        "url": "/2022/03/30/solidfire-capacity-report-html5.html",
        "teaser": null
      },{
        "title": "On-prem Platform9 Managed Kubernetes with SolidFire",
        "excerpt":"Introduction As I set out to do some K8s work that was a good chance to try another Kubernetes distribution with SolidFire. Platform9 Managed Kubernetes (PMK) has a free offering for on-premises Kubernetes clusters that works similar to how NetApp Kubernetes Service used to work (while in beta). You can...","categories": ["kubernetes","storage"],
        "tags": ["netapp","platform","pmk","solidfire","trident"],
        "url": "/2022/03/31/platform-managed-kubernetes-pmk-on-prem-solidfire.html",
        "teaser": null
      },{
        "title": "Rest Server with NetApp E-Series",
        "excerpt":"Introduction How it works Rest Server E-Series Dealing with the risk of storage-side snapshot rotation Storage efficiency Thin vs thick SANtricity volumes Limiting backup window Other use cases Summary Introduction Restic is one of several popular open source backup-and-restore applications. Restic can be executed manually or from other scripts or...","categories": ["storage"],
        "tags": ["backup","data protection","e-series","eseries","netapp","rest server","restic"],
        "url": "/2022/04/03/restic-server-netapp-eseries.html",
        "teaser": null
      },{
        "title": "Nomad batch jobs with BeeGFS and E-Series",
        "excerpt":"Introduction Setup Generic batch job with I/O to parallel filesystem File format conversion Summary Demo Introduction When I wrote about HashiCorp Nomad with NetApp SolidFire last week I mentioned how BeeGFS CSI with NetApp E-Series is of to-do items. This post isn’t about CSI, but an intermediate step. Now, there...","categories": ["storage","containers","kubernetes"],
        "tags": ["analytics","beegfs","e-series","eseries","hashicorp","netapp","nomad","workflow"],
        "url": "/2022/04/05/nomad-beegfs-eseries.html",
        "teaser": null
      },{
        "title": "Consume SolidFire storage from Proxmox hosts",
        "excerpt":"Configure Proxmox 7.1 with SolidFire 12.3 SolidFire Demo VM on Proxmox Some notes for folks who want to use Proxmox 7.1 with SolidFire 12… (PVE 8.4 also works!) Configure Proxmox 7.1 with SolidFire 12.3 First, create a tenant account on SolidFire, such as proxmox1 (in the case you have multiple...","categories": ["storage","containers","virtualization"],
        "tags": ["iscsi","lvm","netapp","proxmox","solidfire"],
        "url": "/2022/04/05/proxmox-solidfire.html",
        "teaser": null
      },{
        "title": "An introduction to NetApp BeeGFS CSI",
        "excerpt":"Introduction Use cases Getting started Options in a mixed environment Deploy and use BeeGFS CSI Data protection Summary Demo Introduction The E-Series devs behind BeeGFS CSI have done a great job not only developing this provisioner but also introducing it to the world. HPC, ML and Data Analytics haven’t been...","categories": ["containers","kubernetes"],
        "tags": ["beegfs","csi","e-series","eseries","netapp"],
        "url": "/2022/04/09/beegfs-csi-introduction.html",
        "teaser": null
      },{
        "title": "Backup and restore NetApp BeeGFS CSI PVs with Kanister",
        "excerpt":"Introduction What Kanister does Summary Demo Introduction In my previous post on BeeGFS CSI I touched upon the topic of data protection with BeeGFS CSI. Here’s a screenshot from that post, showing a restore of Kanister backup for flat files (Wordpress Web site) and a database (MySQL back-end). I didn’t...","categories": ["storage","containers"],
        "tags": ["beegfs","csi","e-series","eseries","kanister","netapp"],
        "url": "/2022/04/13/backup-restore-beegfs-csi-pv-with-kanister-kasten.html",
        "teaser": null
      },{
        "title": "Scaling out Nomad batch jobs with BeeGFS and NetApp E-Series",
        "excerpt":"Introduction Setup Scaling-out IO-intensive batch jobs Shared file system vs. file server vs. internal disk Scale-out batch jobs with Nomad I/O and BeeGFS Getting data in and out of the cluster Scaling out batch jobs File format conversion Simple approach for small clusters Medium and large scale Getting the files...","categories": ["storage"],
        "tags": ["beegfs","e-series","eseries","netapp","nomad","workflow"],
        "url": "/2022/04/24/nomad-batch-job-scale-out-parallel-filesystem-beegfs-e-netapp-series.html",
        "teaser": null
      },{
        "title": "SolidFire Operator for Kubernetes",
        "excerpt":"solidfire-operator is a Proof-of-Concept operator for Kubernetes built using Operator Framework. At the time of publishing this post, it doesn’t do anything useful. It can make changes to SolidFire QoS policies, which in all likelihood is completely useless for your Kubernetes environment. If I find the concept useful I may...","categories": ["automation","storage","containers"],
        "tags": ["ansible","api","devops","netapp","python","redhat","solidfire"],
        "url": "/2022/04/28/solidfire-operator-kubernetes.html",
        "teaser": null
      },{
        "title": "Ephemeral volumes with BeeGFS CSI provisioner on Kubernetes",
        "excerpt":"One of more obvious characteristics of Persistent Volumes is they persist, i.e. survive pod(s) that use them until the claim for the PV itself is deleted, assuming reclaim policy is set to Delete. This isn’t ideal for workloads where pods need a PVC only as long as they run, because...","categories": ["kubernetes","storage"],
        "tags": ["csi","ephemeral","netapp","solidfire","trident"],
        "url": "/2022/04/29/kubernetes-ephemeral-volumes-solidfire-eseries.html",
        "teaser": null
      },{
        "title": "BeeGFS and BeeGFS CSI on ARM64",
        "excerpt":"BeeGFS 7.3.0 for ARM64 Attempt 1 Attempt 2 Video walk-through BeeGFS 7.3.0 for ARM64 ThinkParQ recently released BeeGFS 7.3.0. You can read about it in this press release. The technical types can check the release notes. For me the most exciting novelty is support for ARM64. Why? Well, ARM64 systems...","categories": ["kubernetes","storage"],
        "tags": ["arm64","beegfs","csi","e-series","eseries","netapp"],
        "url": "/2022/04/30/beegfs-csi-on-arm64.html",
        "teaser": null
      },{
        "title": "SolidFire Collector on Kubernetes",
        "excerpt":"What is SFC Making SolidFire Collector work with Kubernetes Appendix: Deploymennt for SFC and Graphite What is SFC Some SolidFire users may have heard of SolidFire Collector, a monitoring tool for SolidFire-based arrays which, after the launch of NetApp HCI, became HCI Collector and added vSphere monitoring. I made one...","categories": ["projects","solidfire"],
        "tags": ["monitoring","netapp","python","solidfire","visualize"],
        "url": "/2022/05/02/solidfire-collector-in-kubernetes.html",
        "teaser": null
      },{
        "title": "Trident CSI REST API",
        "excerpt":"Why access Trident API Controller routes Trident resources Expose the Trident REST API Examples What about it Appendix: List of Trident Resources Why access Trident API Why would one want to access the Trident API? Maybe there’s a bug in the CLI, maybe something’s not readily available through the CLI,...","categories": ["kubernetes","containers","storage"],
        "tags": ["api","csi","netapp","rest","trident"],
        "url": "/2022/05/04/trident-csi-api.html",
        "teaser": null
      },{
        "title": "SolidFire Backup to S3 with Object Lock",
        "excerpt":"How would we use SolidFire Backup to S3 with Object Lock-enabled buckets Practical observations How many S3 objects or accounts do we need Determine suitable access policy Backup job tagging and Object Locks Compliance vs. governance mode How to get to a point-in-time version of an object Conclusion How would...","categories": ["automation","storage"],
        "tags": ["backup","data protection","netapp","object lock","s3","solidfire"],
        "url": "/2022/05/06/solidire-backup-to-s3-with-object-lock.html",
        "teaser": null
      },{
        "title": "GA of SolidFire 12.5",
        "excerpt":"SolidFire and eSDS (containerized SolidFire for 3rd party x86 servers) version 12.5 just came out. I haven’t tried it yet - I’m downloading the SolidFire Demo VM 12.5 as I write this - so I can’t share my personal findings about it, but it has a bunch of small improvements...","categories": ["storage","solidfire"],
        "tags": ["netapp","solidfire"],
        "url": "/2022/05/17/solidfire-12.5.html",
        "teaser": null
      },{
        "title": "Kubernetes with vSphere CSI Plugin and NetApp E-Series",
        "excerpt":"NetApp E-Series are fast-performing disk arrays frequently used by big data, analytics, video processing, NOSQL databases, and HPC applications. You can find more about E-Series here (SSD, HDD) and here (NVMe, SSD, HDD). I don’t have any statistics or breakdowns of how E-Series is used in Kubernetes environments, but if...","categories": ["virtualization","storage","kubernetes"],
        "tags": ["netapp","vmware","tanzu","vsphere","e-series","eseries","csi"],
        "url": "/2022/05/18/vmware-tanzu-netapp-eseries.html",
        "teaser": null
      },{
        "title": "Rightsizing compute resources in the cloud with Spot.io",
        "excerpt":"Most cloud users know about the various options to rent cloud compute resources. Hyperscalers provide recommendations or at least cost reports that give the user the information necessary to make better selection and placement decisions. The problem is how to analyze that information - it’s too much for spreadsheets, and...","categories": ["cloud"],
        "tags": ["economics","netapp","sizing","spot.io"],
        "url": "/2022/05/30/rightsizing-in-the-cloud.html",
        "teaser": null
      },{
        "title": "The new Kasten K10 v5.0 with NetApp SolidFire",
        "excerpt":"Kubernetes-native RBAC S3 Object Lock support “Officialized” (Kanister) blueprints for SQL Server and PostgreSQL Operator aka PGO OpenStack and vSphere in Infrastructure Profiles “Officialized” Veeam Backup Server in Location Profiles K10 v5.0.0 with NetApp SolidFire 12 and NetApp Trident 22.04 The snapshot stuff Selected screenshots Conclusion Appendix A - NetApp...","categories": ["storage","kubernetes"],
        "tags": ["backup","data management","kanister","kasten","netapp","solidfire","trident"],
        "url": "/2022/06/07/kasten-k10-v5-with-netapp-solidfire.html",
        "teaser": null
      },{
        "title": "Copy files to/from BeeGFS before or after scheduled jobs",
        "excerpt":"While the ability to move files (or blocks) from and to other filesystems is nice, it isn’t always necessary or desirable. To keep this short, let’s say we have the following situation: Data ($HOME, etc.) lives on ONTAP NFS or StorageGRID S3 Some compute jobs must run, or simply run...","categories": ["analytics"],
        "tags": ["automation","beegfs","e-series","eseries","netapp","workflow"],
        "url": "/2022/06/14/batch-copy-files-beegfs.html",
        "teaser": null
      },{
        "title": "Apache Hadoop 3 with NetApp E-Series",
        "excerpt":"HDFS Durability and External Protected Storage Does everyone need RF2 HDFS Erasure Coding Compression NFS gateway Snapshots HttpFS, WebHDFS Recommended settings for E-Series Recommendations for Cloudera Enterprise Summary HDFS Durability and External Protected Storage For a long while HDFS predominantly used three replica policy (sometimes shortened as “RF3”) with the...","categories": ["analytics","storage"],
        "tags": ["e-series","eseries","hadoop","hdfs","netapp"],
        "url": "/2022/06/22/e-series-hdfs.html",
        "teaser": null
      },{
        "title": "E-Series as Tier One for multi-tiered Kafka clusters",
        "excerpt":"Multi-tiered storage in Kafka clusters How to leverage E-Series Performance vs. data protection overhead Sequential performance vs. latency Tiering to S3 Compression Evaluating data efficiency Snapshots and replication Environmentals Conclusion I’ve blogged about the unnecessary decade long abuse of JBOD and DAS storage in the context of Hadoop, Splunk, Elastic,...","categories": ["analytics","storage"],
        "tags": ["e-series","eseries","kafka","netapp"],
        "url": "/2022/06/28/kafka-eseries-object-storage.html",
        "teaser": null
      },{
        "title": "Storage efficiency with Kafka 3.2 and NetApp SolidFire 12",
        "excerpt":"Objective How I tested Kafka tests and results Random ASCII records StorageGRID audit log Protecting Kafka on a single site Sizing with RF2 Summary and conclusion Objective I wanted to see how much data efficiency is lost on SolidFire with Kafka’s RF2 and RF3 as well as due to optional...","categories": ["analytics","storage"],
        "tags": ["e-series","efficiency","kafka","netapp","solidfire"],
        "url": "/2022/07/05/kafka-solidfire-efficiency.html",
        "teaser": null
      },{
        "title": "Apache Ozone S3 and NetApp E-Series",
        "excerpt":"I’m supposed to be resting this week and that hasn’t been working out… Still, I’ll try to keep this one shorter than the previous two posts from this week. WTF is Apache Ozone Why should we use Apache Ozone What does an Ozone S3 deployment look like S3 gateway Ozone...","categories": ["analytics","storage"],
        "tags": ["apache","e-series","eseries","netapp","ozone","s3"],
        "url": "/2022/07/06/apache-ozone-netapp-eseries.html",
        "teaser": null
      },{
        "title": "Milvus with NetApp SolidFire and E-Series",
        "excerpt":"WTF is Milvus Storage-related stuff Meta storage (etcd) Logs and queues Object store Storage efficiency High availability of block and S3 storage services Aggregate performance on E-Series WTF is Milvus Milvus is a vector database built for scalable similarity search. Storage-related stuff To get Milvus up and running I first...","categories": ["analytics","storage"],
        "tags": ["lnn","milvus","netapp","search","storage","vector-database"],
        "url": "/2022/07/07/milvus-with-solidfire-e-series.html",
        "teaser": null
      },{
        "title": "Cassandra with SolidFire and E-Series",
        "excerpt":"Introduction Apache Cassandra is an open-source NoSQL distributed database. DataStax has a commercial, value-added bundle based on Cassandra called DataStax Enterprise and a cloud service AstraDB which provides zero lock-in guarantee (users can always fall back to open-source Cassandra). A while ago NetApp released a Technical Report TR-4635 (“NetApp SolidFire...","categories": ["analytics","storage"],
        "tags": ["cassandra","database","e-series","eseries","netapp","solidfire"],
        "url": "/2022/07/09/datastax-cassandra-with-netapp-solidfire-e-series.html",
        "teaser": null
      },{
        "title": "XCP-ng and XOA with NetApp SolidFire iSCSI Storage Repositories",
        "excerpt":"Introduction XCP-NG with SolidFire XOA Conclusion Introduction XCP-ng is an open-source fork of Citrix Xen Server. As the thing with Broadcom and VMware unfolds, people are looking for alternatives. It “feels” similar to Proxmox (which I wrote about here). Although underlying hypervisor technology is different, storage-related integration with iSCSI is...","categories": ["virtualization","storage"],
        "tags": ["netapp","solidfire","xcp-ng","xen","xen server"],
        "url": "/2022/07/10/xcp-ng-with-netapp-solidfire-iscsi.html",
        "teaser": null
      },{
        "title": "Show per-node performance guarantees of SolidFire storage nodes",
        "excerpt":"There’s a PowerShell script sfvid2nid.ps1 in my Awesome SolidFire repository on Github. It produces a table that shows the mapping of volume IDs to node IDs. SolidFire users sometimes ask about checking if their volumes are well-balanced. SolidFire has its own definition of “well” means and users have no direct...","categories": ["solidfire"],
        "tags": ["api","netapp","performance","qos","solidfire","visualize"],
        "url": "/2022/08/04/solidfire-volume-to-node-and-min-guarantees-per-node.html",
        "teaser": null
      },{
        "title": "Apptainer with BeeGFS",
        "excerpt":"Apptainer is based on the Singularity project. It has several advantages over Docker and Portman, but in this post I’ll just write about the ease of use for users who use containers to interactively access shared files (in this case, files on BeeGFS). Apptainer can be installed on hosts that...","categories": ["storage","containers"],
        "tags": ["apptainer","beegfs","e-series","eseries","netapp"],
        "url": "/2022/08/08/apptainer-with-beegfs-mounts.html",
        "teaser": null
      },{
        "title": "S3 service for BeeGFS using Hashicorp Nomad and MinIO gateway",
        "excerpt":"I have a small Nomad cluster which can access a BeeGFS filesystem. One of these host runs Nomad server and client, another runs just Nomad client. Both are also BeeGFS clients. I want to make a BeeGFS directory accessible via S3. Download MinIO, accept the license, etc. Then run this...","categories": ["storage"],
        "tags": ["e-series","eseries","hashicorp","minio","netapp","nomad","s3"],
        "url": "/2022/08/09/nomad-beegfs-minio-s3.html",
        "teaser": null
      },{
        "title": "Leverage BeeGFS in Nextflow to avoid unnecessary data movement",
        "excerpt":"Nextflow configuration and environment variables allow us to make use of BeeGFS with E-Series for most demanding IO tasks. For an example, I may want to keep shared assets in one directory (or on one BeeGFS filesystem) and use another directory as working directory: assets: /mnt/beegfs/assets working directory: /mnt/beegfs/apptainer If...","categories": ["storage","analytics","containers"],
        "tags": ["beegfs","eseries","netapp","nextflow","workflow"],
        "url": "/2022/08/11/leverage-beegfs-nextflow.html",
        "teaser": null
      },{
        "title": "Nomad pack for InfluxDB with BeeGFS filesystem",
        "excerpt":"Nomad Pack and Nomad BeeGFS Nomad Pack for InfluxDB on Nomad with BeeGFS Backup \\\u0026amp; restore Using influx backup Conclusion Nomad Pack and Nomad Nomad Pack is a little bit like “Helm for Nomad”. It’s very new so not yet as powerful as Helm, but considering how much simpler and...","categories": ["storage","containers"],
        "tags": ["beegfs","e-series","eseries","influxdb","monitoring","visualize"],
        "url": "/2022/08/11/nomad-pack-influxdb-beegfs.html",
        "teaser": null
      },{
        "title": "BeeGFS and NetApp E-Series metrics in InfluxDB v2 or Prometheus",
        "excerpt":"NOTE: Since BeeGFS v7.3.3 there’s an improved and self-contained monitoring package. There’s no need to use this approach on BeeGFS v7.3.3 and beyond. See the docs. NetApp has a BeeGFS solution which consists of ThinqParQ BeeGFS and NetApp E-Series arrays. Servers that run BeeGFS are purchased separately from one of...","categories": ["storage","analytics"],
        "tags": ["beegfs","e-series","eseries","influxdb","monitoring","netapp","prometheus","visualize"],
        "url": "/2022/08/15/monitoring-beegfs-and-netapp-eseries-grafana.html",
        "teaser": null
      },{
        "title": "Rocky Linux 8, 9 with NetApp Trident for Docker and SolidFire 12",
        "excerpt":"The official Trident documentation is okay, but it mentions no Rocky Linux. The other problem is Red Hat-like distributions tend to default to Podman, but I couldn’t install Trident Docker volume plugin with Podman. At this time the plugin seems to work only with Docker. Trident Docker volume driver for...","categories": ["storage","linux","solidfire"],
        "tags": ["docker","iscsi","linux","rocky","rocky linux","solidfire","trident"],
        "url": "/2022/08/21/rocky-linux-docker-netapp-trident-solidfire.html",
        "teaser": null
      },{
        "title": "Oracle TimesTen Classic XE notes",
        "excerpt":"Oracle TimesTen XE Classic v22.1 has quite a few requirements and settings related to memory and storage. Some attributes directly and indirectly related to storage: PermSize - the size in MB of the permanent memory region (default: 128) TempSize - the size in MB of the temporary region (default: 64;...","categories": ["storage"],
        "tags": ["database","oracle","performance","timesten"],
        "url": "/2022/08/21/timesten-xe-notes.html",
        "teaser": null
      },{
        "title": "Configuration approaches to NetApp E-Series with ThinkParQ BeeGFS",
        "excerpt":"It may not be easy to digest how BeeGFS with NetApp E-Series is usually configured. One of the good reasons is that it can be configured in many different ways, but then people just ask for one or two suggestions to look at. Another is that many BeeGFS clusters out...","categories": ["storage"],
        "tags": ["beegfs","e-series","eseries","netapp","sizing"],
        "url": "/2022/08/28/configuring-netapp-e-series-solution-for-beegfs.html",
        "teaser": null
      },{
        "title": "SolidFire Backup to S3 over Storage Network",
        "excerpt":"Normally SolidFire 11 and 12 use Management Network for volume backup. Some users prefer to have backup flow over Storage Network. To find a workaround I setup a singleton SolidFire Demo VM with a “reversed” IP configuration: eth0 (Management Interface) - connect it to iSCSI storage network and assign it...","categories": ["solidfire"],
        "tags": ["backup","iscsi","netapp","networking","s3","solidfire","storage network"],
        "url": "/2022/08/29/solidfire-backup-to-s3-over-storage-network.html",
        "teaser": null
      },{
        "title": "SBOM with signed Apptainer containers on BeeGFS",
        "excerpt":"Introduction Why Build data-app container and check its inventory Use it Conclusion Introduction To give credit where credit is due - this post is inspired by a recent update from Singularity in which they noted that Syft has added support for the SIF format used by Singularity (and Apptainer). I...","categories": ["containers"],
        "tags": ["apptainer","sbom","security"],
        "url": "/2022/08/30/apptainer-beegfs-software-bom-sbom.html",
        "teaser": null
      },{
        "title": "LXD containers and VMs on BeeGFS with NetApp E-Series",
        "excerpt":"Introduction Why LXD on BeeGFS (with or without NetApp E-Series) Get started Optimal BeeGFS settings HA BeeGFS client in LXD VMs on LXD server accessing BeeGFS on E-Series Storage-related rant Issues and workarounds Conclusion Introduction LXD is a handy virtualization platform for containers and virtual machines. It also supports Windows...","categories": ["storage","containers","virtualization"],
        "tags": ["beegfs","container","e-series","eseries","lxd"],
        "url": "/2022/09/02/lxd-containers-vms-on-beegfs.html",
        "teaser": null
      },{
        "title": "Brute force sizing NetApp E-Series",
        "excerpt":"Introduction Considerations Create configuration options Choice of query tool Show available options Query capacity range Manual selection of promising candidates Discuss and configure Where’s the metadata, Kenneth What about the performance Why not use MS Excel Alternative approach: Web page with sort and filter features Conclusion NOTE: the Web site...","categories": ["storage"],
        "tags": ["capacity","e-series","eseries","netapp","sizing"],
        "url": "/2022/09/04/brute-force-sizing-netapp-eseries.html",
        "teaser": null
      },{
        "title": "New Dynamic Disk Pool configuration and E-Series SANtricity",
        "excerpt":"Dynamic Disk Pools vs. Disk Groups New DDP configuration What does that mean? Things to note SANtricity Web Services Proxy Web Proxy Container Docs DDP DDP and Thin Volumes Examples of automation with Python Summary Appendix A - GET pools Appendix B - POST volumes Appendix C - GET volumes...","categories": ["storage"],
        "tags": ["api","automation","ddp","e-series","eseries","netapp","powershell","python"],
        "url": "/2022/09/12/new-ddp-and-e-series-santricity-web-restful-api.html",
        "teaser": null
      },{
        "title": "Reading Weka's documentation",
        "excerpt":"WEKA has a nice documentation site based on GitBook. I love good documentation! It’s a Friday evening and I have nothing else to do, so I thought to RTFM and take some notes. Scalability: Scalable: The Weka system linear performance depends on the size of the cluster. Consequently, a certain...","categories": ["random"],
        "tags": ["weka","weka.io"],
        "url": "/2022/09/17/rtfm-weka.html",
        "teaser": null
      },{
        "title": "DDP capacity splitter for E-Series",
        "excerpt":"NOTE: the Web site with this tool was improved and updated on 2024/04/19, so some details below may differ from current functionality Since mid 2022 it’s possible to create smaller DDPs (Dynamic Disk Pools) on SSD-based E-Series arrays. I blogged about it here. As mentioned in that post, the DDP...","categories": ["projects","storage"],
        "tags": ["capacity","ddp","e-series","eseries","netapp","sizing"],
        "url": "/2022/09/18/eseries-ddp-capacity-splitter.html",
        "teaser": null
      },{
        "title": "End of Availability for SolidFire",
        "excerpt":"This week NetApp released product communique CPC-00467 (NetApp support portal login required) on end of availability of SolidFire. EOA is isn’t going to happen immediately so, similarly to NetApp HCI, there’s ample time for users to refresh existing hardware if they want to, and continue using their SolidFire cluster(s). In...","categories": ["solidfire"],
        "tags": ["end of availability","eoa","netapp","solidfire"],
        "url": "/2022/09/23/eoa-solidfire.html",
        "teaser": null
      },{
        "title": "TensorStore with BeeGFS",
        "excerpt":"TensorStore is a new C++ and Python library that provides a uniform API for reading and writing n-dimensional data. Among its Kv store drivers of interest to BeeGFS users is the file driver which uses the filesystem as a key-value store. The key is filesystem path (directory) and the value(s)...","categories": ["analytics","storage"],
        "tags": ["beegfs","e-series","eseries","netapp","tensorstore"],
        "url": "/2022/09/23/tensorstore-with-beegfs.html",
        "teaser": null
      },{
        "title": "Low-hanging BeeGFS efficiency fruit",
        "excerpt":"Following my previous post on TensorStore with BeeGFS I thought I should revisit another item from my lengthy to-do list: filesystem compression. E-Series and storage efficiency Even many NetApp customers aren’t familiar with E-Series so I’ll just say this quickly: E-Series aims to have a lean data path and deliver...","categories": ["storage"],
        "tags": ["beegfs","compression","e-series","efficiency","eseries","netapp"],
        "url": "/2022/09/24/low-hanging-storage-efficiency-fruit-beegfs.html",
        "teaser": null
      },{
        "title": "NetApp Trident v22.07.0 for ARM64",
        "excerpt":"I had thought the posts I wrote about Trident on ARM64 were enough to get almost everyone going, but it seems it’s not hard to get stuck. So I’ve spent a few more hours to: Fork NetApp Trident v22.07.0 Build Trident v22.07.0 for ARM64 Post the updated container to Docker...","categories": ["containers","storage"],
        "tags": ["arm64","csi","netapp","trident"],
        "url": "/2022/09/25/unofficial-netapp-trident-for-arm64.html",
        "teaser": null
      },{
        "title": "Speed of volume creation with BeeGFS CSI",
        "excerpt":"While reading the excellent article Why We Migrated from Kubernetes to Nomad (2021) it occurred to me I spotted some of the same advantages while working on Nomad posts for this blog. I then thought to do a simple experiment to quantify one of the things I noticed, which is...","categories": ["containers","storage"],
        "tags": ["beegfs","csi","e-series","eseries","hashicorp","netapp","nomad"],
        "url": "/2022/09/27/beegfs-csi-nomad-kubernetes.html",
        "teaser": null
      },{
        "title": "Hybrid cloud scenarios with Cloudflare serverless",
        "excerpt":"Introduction Cloudflare scenarios for Hybrid Cloud users Experiment Conclusion Introduction Cloudflare is building a better infrastructure for Hybrid Cloud: Simpler (less cognitive overload) Lower cost Better-performing Architecturally sound (in my opinion) I wanted to illustrate and comment on currently or soon-to-be available options from a perspective of on-premises storage options....","categories": ["cloud","storage"],
        "tags": ["cloudflare","containers","hybrid cloud","netapp","solidfire","workers"],
        "url": "/2022/09/29/cloudflare-serverless.html",
        "teaser": null
      },{
        "title": "Velero 1.9 with AWS and CSI plugins for ARM64",
        "excerpt":"Introduction Non-CSI with Restic and NetApp BeeGFS CSI CSI with NetApp Trident What’s new in 1.9 and 1.8 Velero on ARM64 Restic (ARM64) CSI (ARM64) Introduction See how to prepare the S3 credentials file in this post. Then install after inserting your own S3-related values in the below. AWS S3...","categories": ["kubernetes","storage"],
        "tags": ["arm64","csi","netapp","plugin","velero"],
        "url": "/2022/09/30/velero-backup-192.html",
        "teaser": null
      },{
        "title": "BeeGFS filesystem event monitoring with watcher",
        "excerpt":"Maybe you’ve used an app (or an ONTAP feature) that makes use of the FPolicy API. FPolicy is proven in large and busy NAS environments, and has rich features and integrations for auditing, anti-ransomware protection and more. It is commercially licensed, mostly to ISVs. On Linux OS there are several...","categories": ["storage"],
        "tags": ["beegfs","fsnotify","watch"],
        "url": "/2022/10/19/watch-beegfs-filesystem.html",
        "teaser": null
      },{
        "title": "iRODS or Robinhood HSM with BeeGFS",
        "excerpt":"BeeGFS can work with different storage targets, so just like with Spectrum Scale it is possible to create a filesystem that spans across different disk media and protection schemes. But sometimes you need to move data to another location, for which different filesystems have different approaches. For example: Tier cold...","categories": ["storage"],
        "tags": ["beegfs","e-series","eseries","hsm","irods","netapp"],
        "url": "/2022/10/20/beegfs-hsm-irods-robinhood.html",
        "teaser": null
      },{
        "title": "Notes on MinIO performance with NetApp E-Series",
        "excerpt":"I’ve written about several ways we can take advantage of MinIO with NetApp E-Series back-ends, for example in the post on MinIO on HashiCorp Nomad with BeeGFS I show how BeeGFS/E-Series users can run MinIO to get S3 service without dedicated S3 appliances. I haven’t focused on performance because I...","categories": ["storage"],
        "tags": ["e-series","eseries","minio","netapp","performance","s3"],
        "url": "/2022/10/21/minio-performance-netapp-e-series.html",
        "teaser": null
      },{
        "title": "Rocky Linux 8 and 9 added to NetApp E-Series interoperability matrix",
        "excerpt":"Rocky Linux 8 and 9 have been added to the NetApp E-Series interoperability matrix starting with SANtricity 11.70. Rocky Linux is an open-source enterprise operating system designed to be 100% bug-for-bug compatible with Red Hat Enterprise Linux®. It is under intensive development by the community. Linux is probably the most...","categories": ["storage","linux"],
        "tags": ["e-series","eseries","fc","iscsi","netapp","rocky","rocky linux"],
        "url": "/2022/10/26/e-series-rocky-linux.html",
        "teaser": null
      },{
        "title": "Notes on NetApp E-Series Performance Analyzer",
        "excerpt":"Should we use E-Series Performance Analyzer or SANtricity Web UI to monitor E-Series performance Various E-Series Performance Analyzer (EPA) notes Authentication Using JWT for EPA collector Bypass Web Services Proxy Bypass Web Services Proxy with Graphite (Carbon) instead of InfluxDB v1 Summary Demo and resources NOTE: Credentials in this post...","categories": ["storage"],
        "tags": ["e-series","epa","eseries","grafana","influxdb","monitoring","python","visualize"],
        "url": "/2022/10/26/eseries-performance-analyzer-e-series.html",
        "teaser": null
      },{
        "title": "E-Series SANtricity API with JWT aka Bearer Tokens",
        "excerpt":"Introduction API Check TLS Traditional login JWTs Use SANtricity Bearer Token Demo References Conclusion Introduction SANtricity 11.74 supports JWTs aka bearer tokens. These let us access the API without authentication. Why? You can monitor E-Series performance via the API using a read-only SANtricity account without having its current password You...","categories": ["storage","automation"],
        "tags": ["api","auth","devops","jwt","login","netapp","santricity","token"],
        "url": "/2022/11/08/eseries-santricity-jwt-bearer-tokens.html",
        "teaser": null
      },{
        "title": "On-prem Spot Instaclustr-managed clusters with NetApp E-Series storage",
        "excerpt":"Introduction Compute layer and storage interconnect Small and large clusters HDDs, SSDs, RAID, DDP… How to automate E-Series volume provisioning to hosts Data protection and replication Data and application migration Conclusion Introduction If you haven’t heard of Instaclustr, please visit their Web site and read their blog to find out...","categories": ["storage","cloud"],
        "tags": ["hybrid cloud","instaclustr","netapp","spot.io"],
        "url": "/2022/11/11/netapp-spot-instaclustr-eseries.html",
        "teaser": null
      },{
        "title": "PowerShell password change for local E-Series SANtricity OS users",
        "excerpt":"Long story short, password rotation scripts should directly use the SANtricity (or Web Services Proxy, if you can’t get directly to SANtricity) API and not the CLI. My script can pick either controller and optionally validate the new password. Here I use the admin credentials to set a new password...","categories": ["automation","storage"],
        "tags": ["api","e-series","eseries","netapp","password","powershell","santricity","script"],
        "url": "/2022/12/07/eseries-password-change-powershell.html",
        "teaser": null
      },{
        "title": "Kubernetes and E-Series - DirectPV, TopoLVM, CSI Driver LVM CSI",
        "excerpt":"Update (2026/01/20): See this newer post with options in 2026 CSI choices for E-Series in a Kubernetes environment What’s out there in terms of DAS CSI for Kubernetes Unique DAS approaches How does it work? Advantages of using DAS CSI with E-Series disk arrays Redundancy and data protection with DAS...","categories": ["kubernetes","storage"],
        "tags": ["csi","directpv","e-series","eseries","lvm csi","netapp","topolvm"],
        "url": "/2022/12/09/directpv-topolvm-csi-lvm-das-k8s-with-eseries.html",
        "teaser": null
      },{
        "title": "Forward E-Series SANtricity logs to remote syslog server",
        "excerpt":"Configure SANtricity to send array events to a remote syslog server Configure your syslog server to be able to receive syslog events on a UDP port. Example with an rsyslog server listening at 10514/UDP and accepting logs from two arrays; each has two controllers so we use a compare filter...","categories": ["storage"],
        "tags": ["e-series","eseries","forwarding","log","logging","netapp","syslog"],
        "url": "/2022/12/12/eseries-syslog-forwarding.html",
        "teaser": null
      },{
        "title": "Prometheus exporter for NetApp E-Series SANtricity OS",
        "excerpt":"UPDATE (2026): Since 3.5.3 (enable by option) and 4.0.0 (Prometheus only), E-Series Performance Analyzer export metrics in the Prometheus format. NetApp Harvest also exports SANtricity metrics in the Prometheus format. NetApp E-Series Prometheus Exporter Recently I forked E-Series Performance Analyzer (“EPA”) so that it can work without SANtricity Web Services...","categories": ["storage"],
        "tags": ["e-series","eseries","monitoring","netapp","prometheus","santricity","visualize"],
        "url": "/2022/12/12/monitoring-netapp-eseries-with-prometheus.html",
        "teaser": null
      },{
        "title": "Gathering and forwarding E-Series SANtricity Major Event Log (MEL)",
        "excerpt":"E-Series Performance Analyzer (EPA) v3.0.0 collects MEL (Major Event Log) events and send them to InfluxDB. I think SANtricity syslog events have similar information but I haven’t yet observed them in that context. MEL (Major Event Log) To get MEL events from the SANtricity API we query the API: curl...","categories": ["storage"],
        "tags": ["e-series","eseries","event","log","logging","mel","monitoring","netapp"],
        "url": "/2022/12/13/eseries-santricity-mel-forwarding.html",
        "teaser": null
      },{
        "title": "NetApp BeeGFS CSI driver 1.4.0",
        "excerpt":"This week NetApp released BeeGFS CSI driver v1.4.0 which adds support for newer Kubernetes and BeeGFS. Apart from these updates, container images are now signed with Cosign so no matter if you install the driver from a copy on public registry or upload copy to own registry, you can easily...","categories": ["storage","kubernetes"],
        "tags": ["beeegfs","csi","e-series","eseries","netapp"],
        "url": "/2022/12/16/eseries-beegfs-csi-driver-140.html",
        "teaser": null
      },{
        "title": "SSD disk wear indicator in E-Series SANtricity 11.70",
        "excerpt":"E-Series SANtricity 11.70 shows wear level for SSD/NVMe disks. To view it, simply navigate to view physical disk properties. The indicator shows wear level as amount of performed writes performed so far divided by total supported amount writes for this disk over its lifetime. Two percent means the disk can...","categories": ["storage"],
        "tags": ["e-series","epa","eseries","grafana","monitoring","netapp","santricity","ssd","wear"],
        "url": "/2022/12/21/eseries-ssd-wear-indicator-santricity-117.html",
        "teaser": null
      },{
        "title": "GA of SolidFire 12.7",
        "excerpt":"SolidFire and eSDS (containerized SolidFire for 3rd party x86 servers) version 12.7 was released in late October, but I haven’t blogged about it. I won’t rehash the official What’s new, but I’ll copy the list: Secure CHAP algorithms Dynamic block (bin) sync-in rate Storage node firmware updates Garbage Collection improvement...","categories": ["solidfire"],
        "tags": ["netapp","solidfire"],
        "url": "/2022/12/22/solidfire-12.7.html",
        "teaser": null
      },{
        "title": "Monitor wear level of NetApp E-Series SSDs with API and CLI",
        "excerpt":"At some point (I couldn’t find the exact release in the documentation, but I’ve found it v11.52) E-Series Engineering added SSD wear level metrics to the SANtricity API. Recently I made a short post on where to find that indicator in the SANtricity Web UI. This post is about getting...","categories": ["storage"],
        "tags": ["e-series","epa","eseries","flash","grafana","monitoring","netapp","santricity","visualization","wear"],
        "url": "/2023/01/08/eseries-flash-ssd-wear-level-monitoring.html",
        "teaser": null
      },{
        "title": "Burst on-premises BeeGFS/E-Series to Spot Ocean in the cloud",
        "excerpt":"Problem statement Data replication Storage CSI drivers GPU compute nodes Performance monitoring Workflow Problem statement Enterprises with analytics, HPC and Deep Learning workloads that have high-bandwidth storage requirements use BeeGFS with NetApp E-Series. For various reasons they may need to burst-to-cloud. Some of the main challenges in this process: Data...","categories": ["storage","cloud"],
        "tags": ["analytics","beegfs","e-series","eseries","hybrid cloud","instaclustr","spot","spot.io"],
        "url": "/2023/01/12/beegfs-eseries-hybrid-cloud-spot-ocean-spark.html",
        "teaser": null
      },{
        "title": "NetApp E-Series Performance Analyzer in container environments",
        "excerpt":"EPA on Kubernetes and Nomad is here It took some time to find the time… But it’s almost ready now: in EPA 3.1.0, E-Series metrics collector is completely disentangled from InfluxDB management and operation, and can run on its own (in a shell, Docker, Kubernetes, Nomad). I’m still working on...","categories": ["storage","containers"],
        "tags": ["e-series","epa","eseries","grafana","influxdb","kubernetes","monitoring","netapp","nomad","python","visualization"],
        "url": "/2023/01/14/eseries-performance-analyzer-container-orchestrator-kubernetes.html",
        "teaser": null
      },{
        "title": "Like Flask, but with PowerShell",
        "excerpt":"PowerShell (still) rocks PowerShell-based services Some ideas and use cases De-skill Kubernetes operations Provide RBAC to PowerShell automation Improve logging and monitoring Conclusion PowerShell (still) rocks I haven’t written (and won’t write) a “2022 in review” kind of post, but I did think about it. One of the topics I...","categories": ["automation"],
        "tags": ["devops","powershell","reporting","scripting"],
        "url": "/2023/01/17/automation-with-powershell-server.html",
        "teaser": null
      },{
        "title": "Flash media overprovisioning on NetApp E-Series",
        "excerpt":"Why overprovisioning exists Who needs this BeeGFS example Who doesn’t need this Impact on capacity sizing Impact on deployment Resources Why overprovisioning exists “Dude, where’s my capacity?” People sometimes get confused by “overprovisioning” that E-Series by default does when it uses flash media. I was no exception. This stuff is...","categories": ["storage","containers"],
        "tags": ["e-series","eseries","flash","netapp","overprovisioning","performance","santricity"],
        "url": "/2023/01/17/eseries-ssd-overprovisioning.html",
        "teaser": null
      },{
        "title": "Containerized Cloud Sync Data Broker for Docker, Kubernetes and Nomad",
        "excerpt":"Introduction Containerizing Data Broker Mounting and accessing data But, does it auto-scale? Demo Video demo Introduction I’ve written two posts about Cloud Sync, programmable NetApp service for file replication and migration and mentioned it in a bunch of others. The Cloud Sync service runs in the cloud, but scanning and...","categories": ["cloud","containers"],
        "tags": ["cloud sync","cloudsync","data broker","docker","kubernetes","netapp","nomad","replication","sync"],
        "url": "/2023/01/19/containerized-netapp-cloudsync.html",
        "teaser": null
      },{
        "title": "Minimizing ransomware risks for SolidFire data",
        "excerpt":"SolidFire vs. Ransomware If you want best ransomware protection, consider ONTAP. There’s a lot about it, so I won’t rehash it. Second, if you have SolidFire, that doesn’t mean you’re defenseless. I’ve never seen anyone write about that, so I decided to do something about it. I won’t make this...","categories": ["storage"],
        "tags": ["netapp","ransomware","snapshot","solidfire"],
        "url": "/2023/02/01/solidfire-vs-ransomware.html",
        "teaser": null
      },{
        "title": "Use Cloud Sync API and Elasticsearch to improve data replication",
        "excerpt":"Why and when automate Cloud Sync? Some NetApp Cloud Sync users have many sync relationships (as in dozens). (As of recently the new name for Cloud Sync is “BlueXP Copy and Sync”, but I won’t use it.) At that scale, the use of the Cloud Sync API can become justified....","categories": ["automation"],
        "tags": ["cloud sync","cloudsync","elastic","elasticsearch","elk","metrics","monitoring","visualization"],
        "url": "/2023/02/06/cloud-sync-elasticsearch.html",
        "teaser": null
      },{
        "title": "Store Kasten backups on NetApp E-Series",
        "excerpt":"Backup repository choices for Kasten with E-Series Veeam Repository S3 bucket NFS share Which one to use? Cost and performance Security Backup repository choices for Kasten with E-Series Many Veeam users use E-Series. There’s a NetApp Technical Report for it, currently a copy can be found here. How about Kasten...","categories": ["kubernetes"],
        "tags": ["backup","data protection","e-series","eseries","k8s","kasten","kubernetes","netapp"],
        "url": "/2023/02/09/veeam-eseries-nfs-storage-provider.html",
        "teaser": null
      },{
        "title": "Backup/restore E-Series Performance Analyzer with Kasten K10",
        "excerpt":"Introduction Backup Customizing backup scripts Restore Scenario 1: delete deployments, PVCs and PVs, restore from repository Scenario 2: force delete Trident/SolidFire volumes, followed by the entire epa namespace Scenario 3: revert to a Kasten/Trident snapshot Quirks and fine-tuning Demo Summary Introduction Yesterday’s post on using Kasten with various backup repositories...","categories": ["kubernetes"],
        "tags": ["backup","data protection","e-series","epa","eseries","influxdb","k8s","kasten","kubernetes","netapp"],
        "url": "/2023/02/10/backup-epa-data-on-kubernetes.html",
        "teaser": null
      },{
        "title": "KubeVirt backup, restore with NetApp SolidFire \u0026 Kasten K10",
        "excerpt":"Introduction KubeVirt VMs Snapshot and Backup Restore Demo Summary Update Introduction KubeVirt is still early in its development, but it’s getting better. Some SolidFire users are eager to move their VMs to Kubernetes and since I’ve been playing with Kubernetes to test several other things, I decided to take a...","categories": ["kubernetes","virtualization"],
        "tags": ["backup","csi","data protection","k8s","kasten","kubernetes","kubevirt","netapp","restore","snapshot","solidfire","trident","vm"],
        "url": "/2023/02/12/backup-restore-kubevirt-vms-with-solidfire-kasten-kubernetes.html",
        "teaser": null
      },{
        "title": "Backup and replicate Kubernetes PVs with SolidFire using VolSync",
        "excerpt":"Introduction VolSync Use cases Walk-through VolSync as generic backup and DR application Closing thoughts Introduction There are literally hundreds of applications and workflows for data replication and synchronization. NetApp alone has several (CloudSync, XCP, plus array-based replication). I’ve blogged about them here and you can find those posts using the...","categories": ["kubernetes"],
        "tags": ["backup","k8s","kubernetes","netapp","replication","snapshot","solidfire","synchronization","trident","volsync"],
        "url": "/2023/02/13/volume-replication-solidfire-kubernetes-volsync.html",
        "teaser": null
      },{
        "title": "Velero 1.10 with NetApp Trident and SolidFire",
        "excerpt":"Velero 1.10 came out recently so I tried it with Kubernetes v1.26.1, Trident v23.01, and SolidFire 12.5. tldr; CSI backup works as it used to File-based backup works as well The main changes in Velero 1.10 are the addition of Kopia (also used by Kasten) and improvements in the robustness...","categories": ["kubernetes","storage"],
        "tags": ["backup","csi","data protection","kopia","netapp","restic","solidfire","trident","velero"],
        "url": "/2023/02/17/velero-1-10-with-trident-solidfire.html",
        "teaser": null
      },{
        "title": "Visualize E-Series temperature and power consumption metrics with EPA",
        "excerpt":"EPA v3.3.0 will be the next release of EPA and I’m aiming for two small improvements: Environmental sensor monitoring Power consumption monitoring The first is most likely going to be temperature sensors. I’m still trying to figure out what they mean. The second is total power consumption of the array....","categories": ["storage"],
        "tags": ["e-series","epa","eseries","monitoring","netapp","projects","visualization"],
        "url": "/2023/02/18/epa-eseries-monitor-sensors-psu-power-consumption.html",
        "teaser": null
      },{
        "title": "Elasticsearch performance with E-Series",
        "excerpt":"Introduction Environment Elasticsearch performance in Docker Simple Web log indexing workload SIEM indexing workload Time-series database (TSDB) indexing workload for general monitoring use cases Indexing latency Search latency Effect of Elasticsearch replicas Should we use Elasticsearch replicas with E-Series Should we use E-Series’ snapshots with Elasticsearch Saturating E-Series controllers Performance...","categories": ["monitoring","storage"],
        "tags": ["analytics","e-series","elastic","elasticsearch","elk","epa","eseries","monitoring","netapp","observability"],
        "url": "/2023/02/25/elasticsearch-eseries-performance.html",
        "teaser": null
      },{
        "title": "Protect multi-PVC Kubernetes apps with NetApp Trident, SolidFire",
        "excerpt":"Introduction Cold multi-volume backup without snapshots Group Snapshot-assisted multi-volume backup Backup multi-volume snapshot to S3 with built-in backup-to-S3 Using other methods to backup data from storage snapshots Application-integrated backups Application-consistent snapshots vs. multi-volume storage snapshots Injecting storage snapshot into application-aware workflows Sub-volume partitioning and other tricks Conclusion Introduction Recently I...","categories": ["kubernetes","storage"],
        "tags": ["backup","csi","kanister","netapp","solidfire","trident"],
        "url": "/2023/02/27/group-multi-volume-backup-solidfire-kubernetes-trident.html",
        "teaser": null
      },{
        "title": "Use cases for AWS mountpoint-s3 with NetApp E-Series and SolidFire",
        "excerpt":"AWS mountpoint-s3 Deploy Use cases for E-Series and SolidFire S3 bucket as backup mountpoint Sub-bucket allocation mountpoint-s3 vs application-native backup to S3 E-Series as S3 storage Data sharing with single-host filesystem Analytics Conclusion AWS mountpoint-s3 AWS mountpoint-s3 lets us mount S3 bucket or its path to a Linux mount point,...","categories": ["kubernetes","storage"],
        "tags": ["analytics","backup","e-series","eseries","mountpoint-s3","netapp","s3","solidfire"],
        "url": "/2023/03/16/aws-mountpoint-s3-eseries-solidfire.html",
        "teaser": null
      },{
        "title": "Zero-out and rethin VMDKs on NFS",
        "excerpt":"A workaround for rethinning Create multiple NFS shares for ESXi Mount NFS shares in ESXi Create a VM with extra data disk on one of NFS shares Ensure VM is running and /dev/sdb is usable Format data disk in Linux VM Fill up data disk Remove 50% of data and...","categories": ["virtualization"],
        "tags": ["efficiency","flatcar linux","nfs","ontap","rethin","unmap","vmware","vsphere"],
        "url": "/2023/03/29/zeroout-with-storage-vmotion-rethin.html",
        "teaser": null
      },{
        "title": "Using snapshot attributes in SolidFire",
        "excerpt":"Snapshot attributes in SolidFire Hashtable example Snapshot with attributes Using snapshot attributes Conclusion Snapshot attributes in SolidFire When we create a SolidFire snapshot from the Web UI, we see something like this: That’s not all there is to it. The API allows us to tag snapshots with a hashtable. If...","categories": ["storage","automation"],
        "tags": ["api","backup","consistency group","devops","netapp","powershell","snapshot","solidfire"],
        "url": "/2023/04/01/using-solidfire-snapshot-attributes.html",
        "teaser": null
      },{
        "title": "CloudCasa, Velero, NetApp Trident, and SolidFire",
        "excerpt":"Table of Contents Table of Contents Conclusion Introduction Does it work with Trident and SolidFire? How does it work? Summary Conclusion If you’re a Velero user or would like to use Velero if it had a Web UI, give Cloud Casa for Velero a try. Introduction CloudCasa added Velero support...","categories": ["storage","kubernetes"],
        "tags": ["backup","cloudcasa","csi","data protection","kubernetes","netapp","pvc","solidfire","trident","velero"],
        "url": "/2023/04/15/cloudcasa-netapp-trident-solidfire.html",
        "teaser": null
      },{
        "title": "Azure Linux with SolidFire iSCSI targets",
        "excerpt":"Now that Azure Linux is out, maybe some SolidFire users wonder if Azure Linux iSCSI can connect to SolidFire targets? I don’t think there are many such users out there because although Azure Linux can run anywhere, it’s probably going to be rare in on-premises environments. Because of that I’m...","categories": ["storage","solidfire"],
        "tags": ["azure","cbl-mariner","kubernetes","linux","netapp","solidfire"],
        "url": "/2023/05/29/microsoft-azure-linux-with-solidfire-iscsi.html",
        "teaser": null
      },{
        "title": "Versity S3 Gateway",
        "excerpt":"What As some may recall, over a year ago MinIO stopped supporting its gateway deployment type (aka MinIO Gateway). I blogged about that topic here. Since then several things have happened in this are, such as the MinIO-WEKA licensing spat (or maybe more, but I haven’t heard that it progressed...","categories": ["storage"],
        "tags": ["e-series","eseries","gateway","s3","versity"],
        "url": "/2023/06/14/versity-s3-posix-gateway.html",
        "teaser": null
      },{
        "title": "StorageGRID and Elasticsearches",
        "excerpt":"Why “Elasticsearches”? Because there’s more than one. And people often don’t even know enough to be confused. Wait, what? There are two things you can currently (NetApp StorageGRID 11.7) do with Elasticsearch more or less “out of the box”: Log forwarding Search There’s are also things Elasticsearch can do with...","categories": ["storage","analytics"],
        "tags": ["elasticsearch","elk","logstash","netapp","s3","search","storagegrid","syslog"],
        "url": "/2023/07/20/storagegrid-and-elaticsearches.html",
        "teaser": null
      },{
        "title": "Comparison between S3 object versioning and WORM with NetApp StorageGRID",
        "excerpt":"Terms Versioning in the S3 API is a means of keeping multiple variants of an object in the same bucket, according to AWS. WORM is a generic concept and stands for “Write Once, Read Many”. In data storage it describes the ability to create indelible files and directories. Obviously, with...","categories": ["storage"],
        "tags": ["netapp","s3","storagegrid","version","versioning","worm"],
        "url": "/2023/07/21/storagegrid-comparison-between-versioning-and-worm.html",
        "teaser": null
      },{
        "title": "Use ONTAP S3 as backup destination for Velero",
        "excerpt":"Update (2024/06): I haven’t tested this yet, but it seems after Velero AWS Plugin v1.9, ONTAP S3 users can no longer use Velero. One workaround for this is to uninstall Velero plugin for AWS v.1.9 or v1.10 and install v1.8.2 (latest v1.8). See Velero AWS Plugin and SignatureDoesNotMatch nonsense for...","categories": ["storage","backup"],
        "tags": ["backup","data protection","netapp","object store","ontap","s3","velero"],
        "url": "/2023/07/26/ontap-s3-as-velero-object-store.html",
        "teaser": null
      },{
        "title": "Thanos with StorageGRID, ONTAP S3 and MinIO on E-Series",
        "excerpt":"Introduction Thanos’ object storage component seems to use S3-compliant object stores in reasonably simple ways which lead me to believe it should be easy to get working. In this post I examine different choices and mention some high-level guidelines to help NetApp customers determine what may be better for them....","categories": ["storage","analytics"],
        "tags": ["e-series","eseries","minio","netapp","object store","ontap","prometheus","s3","storagegrid","thanos"],
        "url": "/2023/07/28/thanos-with-minio-eseries-or-ontap-s3.html",
        "teaser": null
      },{
        "title": "SolidFire management Web site and API endpoint behind a proxy",
        "excerpt":"Introduction Later (12.*) versions of SolidFire have this annoying authentication callback redirect which seems to prevent proper reverse proxying of the Web UI. I haven’t found a way to make HTTPS reverse proxy work for the Web UI. Environment and problem description Client: 192.168.1.13 Proxy server: 192.168.1.137 (s137.datafabric.lan) with a...","categories": ["storage","solidfire"],
        "tags": ["api","devops","forward proxy","netapp","nginx","proxy","reverse proxy","squid"],
        "url": "/2023/07/31/solidfire-web-management-api-behind-proxy.html",
        "teaser": null
      },{
        "title": "FSCrawler for basic filesystem analytics in Elasticsearch",
        "excerpt":"Introduction Sometimes you want files, directories, and even content indexed and searchable for whatever purposes. FSCrawler does that, it also stores various metadata (and allows you to customize it, obviously) and it’s free. It uses Apache Tika and can optionally perform Tesseract-based OCR. See their docs for more. What is...","categories": ["storage","analytics"],
        "tags": ["audit","compliance","elasticsearch","elk","filesytem","fscrawler","indexing","search"],
        "url": "/2023/08/01/fscrawler-filesystem-analytics-elasticsearch.html",
        "teaser": null
      },{
        "title": "Change E-Series DDP preservation capacity on-the-fly",
        "excerpt":"Requirement Some users want to start small and flexibly add disks in small increments (1, 2, 3) later. For various reasons, DDP is a good match for that. The most obvious argument against using classic RAID is one isn’t supposed to create weird RAID 5 or 6 widths - it...","categories": ["storage"],
        "tags": ["ddp","e-series","eseries","expand","netapp","pool","preservation","shrink"],
        "url": "/2023/08/02/eseries-increase-reserve-preservation-capacity-drives.html",
        "teaser": null
      },{
        "title": "What's new in NetApp Trident v23.07",
        "excerpt":"Introduction Trident v23.07 hasn’t been officially released or announced, but the code seems finalized. Rather than wait for the official announcement and republish some of its highlights, I’ll simply comment on the details I find noteworthy. Notably, while I use Trident, I don’t deep dive into it with ONTAP backends....","categories": ["storage","kubernetes"],
        "tags": ["arm64","csi","netapp","ontap","solidfire","trident"],
        "url": "/2023/08/02/netapp-trident-v2307.html",
        "teaser": null
      },{
        "title": "Basic notes on h2o GPT from a storage perspective",
        "excerpt":"So… I don’t use Generative AI. I used it a bit before it was popular (before ChatGPT 4.0 came out) to automate SolidFire CLI, saw how it works, and while it was interesting I didn’t see immediate use cases for it in my life. Now Generative AIs are much more...","categories": ["storage"],
        "tags": ["ai","generative ai","gpt","h2o","lln","netapp"],
        "url": "/2023/08/04/h2o-storage-notes-h2ogpt.html",
        "teaser": null
      },{
        "title": "StatefulSet PVC Retention with Trident and SolidFire",
        "excerpt":"Introduction PVC retention has entered beta in Kubernetes v1.27, and some Trident-SolidFire users may be wondering if that’s something that can benefit them and how. As a reminder, the persistentVolumeClaimRetentionPolicy section is new: apiVersion: apps/v1 kind: StatefulSet ... spec: persistentVolumeClaimRetentionPolicy: whenDeleted: Retain whenScaled: Delete As you probably figure, these will...","categories": ["storage","kubernetes"],
        "tags": ["csi","netapp","retention","solidfire","statefulset","trident"],
        "url": "/2023/08/21/trident-new-stateful-set-delete-feature.html",
        "teaser": null
      },{
        "title": "Per-site erasure-coded copies of data with NetApp StorageGRID",
        "excerpt":"Introduction By default NetApp StorageGRID uses “2 Copy” ILM policy: make 2 copies anywhere, as long as it’s on different nodes. Because StorageGRID storage nodes use protected storage (RAID-like, not JBOD), storage node’s data is already protected from disk drive loss. As always, there are situations where people want, need...","categories": ["storage"],
        "tags": ["ec","erasure coding","ilm","netapp","policy","s3","storagegrid"],
        "url": "/2023/08/22/storagegrid-simple-two-site-copy-and-ec-ilm-example.html",
        "teaser": null
      },{
        "title": "SolidFire backup-to-S3 using ONTAP S3 destination",
        "excerpt":"Introduction Backup to ONTAP S3 Network configuration Workflow Discussion Backup to ONTAP S3 DR to ONTAP S3 Alternative “backup to S3” approaches Conclusion Introduction SolidFire can backup its volume contents to, and restore from, generic S3 object stores. It’s a free feature included with every cluster. AWS S3, (post-v12) MinIO,...","categories": ["storage","solidfire"],
        "tags": ["backup","netapp","ontap s3","restore","s3","snapmirror","solidfire"],
        "url": "/2023/08/26/solidfire-backup-to-ontap-s3.html",
        "teaser": null
      },{
        "title": "Microsoft SQL Server data virtualization PolyBase with S3 Object Stores",
        "excerpt":"What, why and how HTTP Access from SQL Server Where does Docker come in Other S3 clients Backup use case Compatibility Conclusion What, why and how PolyBase is a data virtualization feature in Microsoft SQL Server and Azure Synapse Analytics. What does it do? PolyBase enables your SQL Server instance...","categories": ["storage","analytics"],
        "tags": ["backup","ontap s3","parquet","polybase","s3","sql server","storagegrid"],
        "url": "/2023/08/28/sql-server-polybase-s3.html",
        "teaser": null
      },{
        "title": "Storage considerations for Memphis message broker",
        "excerpt":"What is Memphis Storage-related observations Tiers S3 tier Disk and object storage (S3) considerations Conclusion What is Memphis According to them, Memphis.dev is an intelligent, frictionless message broker. I would describe it is “Kafka minus headaches”. If you hate Java, you may like Memphis. At this time Memphis is at...","categories": ["analytics"],
        "tags": ["analytics","broker","e-series","eseries","memphis","memphis.dev","message broker","queue","s3","streaming"],
        "url": "/2023/08/29/introduction-to-memphis-message-broker.html",
        "teaser": null
      },{
        "title": "Monitor SolidFire clone and backup jobs through API",
        "excerpt":"Problem API methods Finding SolidFire API limits Clone jobs Slice sync jobs Clone sync jobs Remote sync jobs Bulk (backup, restore) jobs Opportunities for improvements and integrations Faster access to volume clones Faster multiple clones from a single volume Auto-adjust QoS on volumes involved in bulk jobs Get available bulk...","categories": ["solidfire","automation"],
        "tags": ["api","backup","clone","data protection","netapp","powershell","python","solidfire","sync"],
        "url": "/2023/08/30/monitoring-solidfire-clone-and-backup-jobs.html",
        "teaser": null
      },{
        "title": "Teradata Vantage with NetApp S3 object stores",
        "excerpt":"Introduction Teradata Vantage Impressive screenshot Choosing S3 Storage Officially supported Sequential performance Scale of capacity Random performance Multi-site deployments Conclusion Introduction External tables on S3 are asn increasingly popular solution. From the “built-in” (into the S3 API) S3 Select to Teradata, you can use S3 like a database. As I’ve...","categories": ["analytics"],
        "tags": ["delta lake","json","nos","ontap s3","parquet","s3","storagegrid","teradata","vantage"],
        "url": "/2023/08/31/teradata-ons-s3-netapp.html",
        "teaser": null
      },{
        "title": "Block volume mode in Kubernetes with SolidFire",
        "excerpt":"Introduction Digression Purpose Volume mode in PVC How does this help us with git clone problem Conclusion Appendix A - example with Trident v24.06 and SolidFire Introduction Two days ago I revisited some old volume backup and cloning topics. Digression Later that day I spotted this query in a community...","categories": ["kubernetes","solidfire","storage"],
        "tags": ["btrfs","csi","fileystem","kubernetes","solidfire","trident","volumemode","zfs"],
        "url": "/2023/09/01/kubernetes-solidfire-block-volumemode.html",
        "teaser": null
      },{
        "title": "SolidFire backup-to-S3 with Backblaze",
        "excerpt":"I’ve written a dozen posts about SolidFire’s “backup to S3”, so I’ll just skip all that and focus on Backblaze. To test if SolidFire’s backup to S3 feature can work with Backblaze, I create a new bucket solidfire-backup (bucket name must be unique service-wide, so pick another name!). I didn’t...","categories": ["solidfire"],
        "tags": ["b2","backblaze","backup","data management","restore","s3","solidfire"],
        "url": "/2023/09/02/solidfire-backup-to-s3-backblaze-b2.html",
        "teaser": null
      },{
        "title": "Using synthetic SolidFire S3 backups for Dev/Test purposes",
        "excerpt":"Why Automation Generate data and backup volumes Restore S3 backups to new SolidFire volumes Restore-related notes Cost estimation Conclusion Why It’s one of those seemingly obvious things - after you’ve read the title, you know what it is and it seems so simple. But - like me - maybe you’ve...","categories": ["solidfire","automation"],
        "tags": ["data","devops","restore","s3","sample","solidfire","synthetic","volume"],
        "url": "/2023/09/02/solidfire-test-volumes.html",
        "teaser": null
      },{
        "title": "MinIO Erasure Coding with NetApp E-Series",
        "excerpt":"The concept Recommendations Single rack Three racks Non-standard EC:1 on VI/K8s with E-Series Tolerance to disk loss E-Series with unprotected media MinIO without EC Getting the most out of E-Series in MinIO EC environments Appendix A The concept I’ve touched upon this in previous blog posts, but I wanted to...","categories": ["storage"],
        "tags": ["dpp","e-series","ec","ef300","ef600","erasure coding","eseries","minio","netapp","s3"],
        "url": "/2023/09/03/minio-erasure-coding-and-netapp-e-series.html",
        "teaser": null
      },{
        "title": "Use Simple Backups to file-backup cloned SolidFire volumes to S3/B2",
        "excerpt":"What is Simple Backups? Use Simple Backups for File-type backup with SolidFire clones mounted to a “backup VM” Backup sizes compared to SolidFire’s Backup to S3 Thoughts on Simple Backups Needs improvement The good Conclusion What is Simple Backups? Today I evaluated Simple Backups, a managed backup-as-a-service. Simple Backups can...","categories": ["solidfire","automation"],
        "tags": ["backup","data","data protection","restore","s3","simple backups","simplebackups","solidfire"],
        "url": "/2023/09/03/simplebackup-with-solidbackup.html",
        "teaser": null
      },{
        "title": "SolidBackup with Kopia",
        "excerpt":"Objectives and tools Steps to set up backup with Kopia Steps on OS and SolidBackup Steps related to Kopia Ensuring SolidBackup and Kopia schedules don’t overlap Refresh source volumes for next round of SolidBackup cloning Steps to restore a volume or file Alternative approaches to using Kopia One Kopia per...","categories": ["solidfire","automation"],
        "tags": ["b2","backup","data","data protection","kopia","restore","s3","solidfire"],
        "url": "/2023/09/03/solidbackup-with-kopia.html",
        "teaser": null
      },{
        "title": "ThinkParQ takes over NetApp-created BeeGFS CSI driver",
        "excerpt":"I’ve written several posts about NetApp’s BeeGFS CSI driver. BeeGFS CSI for Kubernetes The Github project has been cleanly transferred to ThinkParQ, so BeeGFS users can keep using it. Because of the transfer, the old link still works - it redirects to the new link and both of these links...","categories": ["kubernetes","storage"],
        "tags": ["beegfs","csi","e-series","kubernetes","netapp"],
        "url": "/2023/09/08/beegfs-csi-driver-lives-on.html",
        "teaser": null
      },{
        "title": "Velero 1.12 and CSI Snapshot Data Movement with NetApp SolidFire",
        "excerpt":"Introduction WTF is CSI Snapshot Data Movement (CSI SDM) Why is that a Good Thing Get ready to use CSI SDM with NetApp Astra Trident CSI and SolidFire Software stack Backup workflow Conclusion Appendix A - Demo Appendix B - CSI SDM backup job details Introduction I’ve written a bunch...","categories": ["kubernetes","solidfire"],
        "tags": ["backup","csi","kopia","netapp","snapshot","solidfire","velero"],
        "url": "/2023/09/15/velero-csi-snapshot-data-movement-with-netapp-solidfire.html",
        "teaser": null
      },{
        "title": "Event monitoring with SNMP traps from NetApp E-Series arrays",
        "excerpt":"Introduction Configure SNMP trap destination in SANtricity OS Get E-Series MIB files and OID SANtricity SNMP walk SANtricity SNMP traps and trap examples E-Series-specific SM10-R3-MIB and ES-NETAPP Generic Other approaches to delivering notifications to SNMP trap destinations Forwarding notifications to other SNMP and non-SNMP destinations Conclusion Appendix A - E-Series...","categories": ["storage"],
        "tags": ["e-series","eseries","inf-01-00","mib","monitoring","netapp","observability","oid"],
        "url": "/2023/09/17/netapp-e-series-snmp-trap-notifications.html",
        "teaser": null
      },{
        "title": "Versity S3 Gateway with BeeGFS",
        "excerpt":"What Config How Using Conclusion Appendix - External performance test What I’ve blogged about VersityGW before and concluded that for some users it’s a promising alternative to MinIO GW. That includes the users of NetApp’s BeeGFS-E-Series solution. Usually the goal is to be able to download files via S3. S3...","categories": ["storage"],
        "tags": ["beegfs","e-series","eseries","gateway","s3","versity","versitygw"],
        "url": "/2023/09/20/versity-gw-s3-posix-gateway-beegfs-eseries.html",
        "teaser": null
      },{
        "title": "Ubuntu 22.04 LTS as iSER client to NetApp E-Series",
        "excerpt":"Problem statement E-Series side Ubuntu side Hardware and software stack Setup workflow Tips and tricks SANtricity Host settings SANtricity iSER settings OS rescue mode What’s what and Mellanox OFED Netplan and MTU ifaces Multipath Target discovery Volume partitioning and sanlun command Conclusion Problem statement WTF is iSER? iSER aka iSCSI...","categories": ["storage"],
        "tags": ["e-series","ef-series","eseries","iscsi","iser","netapp","rdma"],
        "url": "/2023/09/22/ubuntu-lts-netapp-eseries-iser.html",
        "teaser": null
      },{
        "title": "Monitoring NetApp E-Series with PRTG",
        "excerpt":"Introduction Software stack Getting E-Series events and metrics into PRTG Generic probes SNMP walk SNMP traps Custom sensor script API access Conclusion Appendix A - SNMP walk (“Needs Attention” status check) Appendix B - SNMP Trap Receiver sensor Appendix C - HTTP Push Data sensor (performance monitoring) Write a script...","categories": ["storage","monitoring"],
        "tags": ["custom","e-series","eseries","plugin","powershell","prtg","snmp","traps"],
        "url": "/2023/09/25/monitoring-netapp-eseries-with-prtg.html",
        "teaser": null
      },{
        "title": "Stand-alone and Consistency Group snapshots on NetApp E-Series",
        "excerpt":"How does it work? Limits Thin or thick? How much to reserve for SANtricity snapshots? What can we do with SANtricity snapshots and clones Use case 1: plain old snapshots Use case 2: snapshots with anti-ransomware characteristics Use case 3: Dev/Test and backup offload Managing reserved capacity Consistency groups and...","categories": ["storage","automation"],
        "tags": ["api","cg","clone","consistency group","e-series","eseries","powershell","python","santricity","snapshot"],
        "url": "/2023/10/05/snapshots-and-consistency-groups-with-netapp-e-series.html",
        "teaser": null
      },{
        "title": "Benefits of RAID 1 in E-Series DDP",
        "excerpt":"What is this about again? Why is RAID 1 on DDP a good idea? Is R1 on DDP really faster? Which workloads can benefit from mixed RAID 1 and RAID 6 volumes in DDP Data loss protection vs. classic RAID 1 VG Conclusion What is this about again? Even now,...","categories": ["storage"],
        "tags": ["ddp","e-series","ef-series","eseries","netapp","r1","r10","raid1","raid6","volume group"],
        "url": "/2023/10/08/raid1-in-netapp-eseries-ddp.html",
        "teaser": null
      },{
        "title": "Monitor snapshot and clone repositories of NetApp E-Series SANtricity OS",
        "excerpt":"Problem statement Considerations First iteration Second iteration Conclusion Problem statement SANtricity has supported snapshots and clones forever, but monitoring them can be a challenge. That is obvious if you look at the SANtricity Web UI: related information may be confusing but if you think of how it could be improved,...","categories": ["storage"],
        "tags": ["clone","e-series","ef-series","eseries","monitoring","netapp","repository","snapshot","snapshot image","snapshot volume"],
        "url": "/2023/10/12/snapshot-clone-repository-monitoring-in-eseries.html",
        "teaser": null
      },{
        "title": "Faster PostgreSQL with DDP-based RAID 1 compared to DDP-based RAID 6",
        "excerpt":"Introduction Environment Tests Results Other performance views Conclusion Introduction In the post Benefits of RAID 1 in E-Series DDP I highlighted the performance benefit of DDP-based RAID 1 over DDP-based RAID 6 using a synthetic performance test (fio). This post attempts to make that comparison more “real-life” by running a...","categories": ["storage"],
        "tags": ["e-series","eseries","netapp","performance","pgbench","postgresql","r1","raid 1","raid 6"],
        "url": "/2023/10/17/netapp-eseries-raid1-vs-raid6-ddp-comparison.html",
        "teaser": null
      },{
        "title": "Monitor Snapshot Consistency Groups of NetApp E-Series SANtricity OS",
        "excerpt":"Problem statement Considerations SANtricity UI Consistency Group Sensor for PRTG What’s missing but would be nice to have Conclusion Problem statement SANtricity OS supports Snapshot Consistency Groups (I like to call them CGs) and while it’s easy to use the basic CGs features, it’s not that easy to monitor them....","categories": ["storage"],
        "tags": ["clone","consistency group","e-series","ef-series","eseries","monitoring","netapp","snapshot","snapshot image","snapshot volume"],
        "url": "/2023/10/29/consistency-group-monitoring-in-eseries.html",
        "teaser": null
      },{
        "title": "E-Series Perf Analyzer (EPA) v3.3.0",
        "excerpt":"Introduction Power Temperature What does V3.3.0 do for expansion shelves? What’s next for EPA? Database Grafana Other wish-list items Introduction My fork of E-Series Perf Analyzer (EPA) may soon see another release, v3.3.0. The changes are already in master branch, but I need to do some testing before I release....","categories": ["storage"],
        "tags": ["e-series","e-series perf analyzer","ef-series","epa","eseries","grafana","influxdb","monitoring","observability","psu","sensors","temperature"],
        "url": "/2023/11/04/eseries-perf-analyzer-epa-330.html",
        "teaser": null
      },{
        "title": "NetApp E-Series sizing for Splunk 9 with SmartStore",
        "excerpt":"Introduction Existing material Related posts on this blog Observations TB per day Events per day Sizing challenges Splunk 9 SmartStore StorageGRID StorageGRID performance StorageGRID capacity MinIO E-Series storage layout Storage sizing example with Splunk Enterprise with SmartStore SmartStore on flash media SmartStore on NL-SAS SmartStore churn and slowness Multi-array and...","categories": ["storage"],
        "tags": ["e-series","ef-series","eseries","smartstore","splunk"],
        "url": "/2023/11/06/netapp-eseries-sizing-for-splunk-smartstore.html",
        "teaser": null
      },{
        "title": "Send NetApp SolidFire metrics to Splunk HTTP Event Collector aka HEC",
        "excerpt":"Introduction Splunk makes things a bit more complicated than necessary when it comes to using their evaluation software. At the same time, I have to ask myself is it any easier with SolidFire demo VM? Not really. It requires registration, and Splunk doesn’t. So let’s just move on. But when...","categories": ["storage","solidfire","analytics"],
        "tags": ["element","hec","http event collector","monitoring","solidfire","splunk"],
        "url": "/2023/11/12/send-solidfire-metrics-splunk-hec-http-event-collector.html",
        "teaser": null
      },{
        "title": "Calculate snapshot capacity utilization on NetApp SolidFire",
        "excerpt":"Introduction Clone and analyze Example with Postgres writeBytes metric Cost issue Do we still need to clone those snapshots? How to minimize storage utilization by snapshots Conclusion Introduction Today I came up with an idea on how to calculate snapshot capacity utilization for a storage account on SolidFire. As a...","categories": ["storage","solidfire","monitoring"],
        "tags": ["api","netapp","snapshot","solidfire"],
        "url": "/2023/11/20/netapp-solidfire-calculate-snapshot-capacity-utilization.html",
        "teaser": null
      },{
        "title": "NetApp SolidFire with GenAI and inferencing workloads",
        "excerpt":"Introduction Inferencing with SolidFire Examples Making use of iSCSI Share data with a parallel file system Share data without a parallel file system Use SolidFire from Jupyter Ready-to-clone PVs for tools, applications, models Conclusion Appendix A - volume templates and fast clones Introduction As I’ve mentioned several times, SolidFire isn’t...","categories": ["storage","solidfire","ai"],
        "tags": ["ai","devops","netapp","solidfire"],
        "url": "/2023/11/22/genai-with-netapp-solidfire.html",
        "teaser": null
      },{
        "title": "Postgres, pgvector, E-Series and Instaclustr",
        "excerpt":"NOTICE: all credentials and tokens on this page are samples, not leaked. Introduction pgvector Instaclustr NetApp E-Series Wait, what does pgvector actually do and is it any good? pgvector notes Conclusion Introduction In recent years, due to their growing popularity, there’s been a number of new vector databases. Why now?...","categories": ["storage","cloud","analytics"],
        "tags": ["ai","analytics","cloud","instaclustr","pgvector","postgres","postgresql","rag","vector"],
        "url": "/2023/11/28/postgres-pgvector-instacluster-eseries.html",
        "teaser": null
      },{
        "title": "Snapshots and ILM with Elasticsearch 8",
        "excerpt":"Introduction Elasticsearch “snapshots” Snapshot to S3 vs. snapshot to Path Multiple repositories Backup performance Elasticsearch ILM Relationship between ILM, snapshots and searchable snapshots What does any of this have to do with E-Series? Conclusion Appendix A - selected API responses Introduction I’ve written several posts about Elasticsearch (find them in...","categories": ["storage","analytics"],
        "tags": ["analytics","backup","e-series","elasticsearch","elk","ilm","minio","netapp","s3","storagegrid"],
        "url": "/2023/11/30/elasticsearch-ilm-netapp-eseries.html",
        "teaser": null
      },{
        "title": "Containerized BeeGFS with NetApp E-Series",
        "excerpt":"Introduction Sometimes we want to run BeeGFS in containers. It’s possible and, since the recent efforts by the BeeGFS vendor ThinkParQ, easy. Why Why deploy containerized BeeGFS? As I demonstrated in BeeGFS in VMs: BeeGFS in VMs can be deployed in minutes (including VMs, 10 minutes) Virtualized BeeGFS can deliver...","categories": ["storage"],
        "tags": ["beegfs","docker","e-series","eseries","kubernetes","netapp"],
        "url": "/2023/12/02/containerized-beegfs-with-netapp-eseries.html",
        "teaser": null
      },{
        "title": "Deceptive nvidia-smi output",
        "excerpt":"I’m curious if I should buy a more expensive GPU so I use nvidia-smi to see how busy the current one is. $ sudo nvidia-smi Wed Dec 6 13:09:01 2023 +---------------------------------------------------------------------------------------+ | NVIDIA-SMI 545.23.08 Driver Version: 545.23.08 CUDA Version: 12.3 | |-----------------------------------------+----------------------+----------------------+ | GPU Name Persistence-M | Bus-Id Disp.A |...","categories": ["monitoring"],
        "tags": ["nvidia"],
        "url": "/2023/12/06/deceptive-nvidia-smi.html",
        "teaser": null
      },{
        "title": "RBAC and delegation for SolidFire JSON-RPC API with Lua",
        "excerpt":"Introduction Fixing RBAC with a TLS-terminating reverse proxy Lua in reverse proxy path JSON-RPC Lua and JSON-RPC Complicate things with custom APIs How can we use this with Trident Conclusion Introduction As explained here, SolidFire never implemented proper RBAC. That post also shows a workaround with Ansible (and Ansible Tower),...","categories": ["storage","solidfire","automation"],
        "tags": ["api","delegation","management","rbac","roles","solidfire"],
        "url": "/2023/12/07/solidfire-rbac-for-json-rpc-api.html",
        "teaser": null
      },{
        "title": "NetApp SolidFire backup to S3 and MinIO compression savings",
        "excerpt":"Introduction SolidFire backup to S3 MinIO compression Results Conclusions Introduction I’m not sure if I used these volumes in this post (also related to SolidFire backup/restore to/from S3) or in the Kopia post. Probably the latter, as the sizes match. Anyway, I got ‘em, there’s 10 of ‘em, each 66.67%...","categories": ["storage","solidfire"],
        "tags": ["backup","compression","data protection","minio","netapp","restore","solidfire"],
        "url": "/2023/12/10/solidfire-backup-to-minio-compression.html",
        "teaser": null
      },{
        "title": "UNMAP/TRIM Hyper-V volumes backed by NetApp SolidFire",
        "excerpt":"Introduction General notes on NTFS rehinning and SolidFire QoS-related tips Prepare Windows host volume SDelete SDelete with Windows guests on Hyper-V TRIM/UMAP enabled vs SDelete Normal behavior (TRIM/UMAP enabled) TRIM/UNMAP disabled TRIM/UNMAP disabled and enabled mid-way Conclusion Introduction Hyper-V users sometimes wonder about various details of rethinning NTFS volumes backed...","categories": ["storage","solidfire"],
        "tags": ["ntfs","rethin","retrim","sdelete","solidfire","trim","unmap","windows"],
        "url": "/2023/12/12/solidfire-unmap-hyper-v.html",
        "teaser": null
      },{
        "title": "PyTorch checkpointing workload with NetApp E-Series",
        "excerpt":"Introduction Torch checkpoints Filesystem format, path and files Example Storage considerations File system considerations S3 vs cluster file system Hybrid cloud options Conclusion Appendix A - Orbax Introduction Checkpoints save the state of the system and that state can be used to resume work without losing work already done. One...","categories": ["storage","ai"],
        "tags": ["checkpoint","dcp","distributed","eseries","load","pytorch","save","torch"],
        "url": "/2024/01/10/ai-deep-learning-pytorch-checkpointing-eseries.html",
        "teaser": null
      },{
        "title": "Kubernetes KEDA with NetApp SolidFire and E-Series",
        "excerpt":"Introduction KEDA concepts and components Scalers KEDA and persistent storage SolidFire E-Series Storage-related events Storage logs Conclusion Introduction WTF is KEDA? From their site: KEDA is a Kubernetes-based Event Driven Autoscaler. With KEDA, you can drive the scaling of any container in Kubernetes based on the number of events needing...","categories": ["storage","kubernetes","automation"],
        "tags": ["autoscaling","csi","e-series","eseries","keda","kubernetes","solidfire","trident"],
        "url": "/2024/01/24/kubernetes-keda-netapp-solidfire-eseries.html",
        "teaser": null
      },{
        "title": "NetApp E-Series DAS or SAN storage as Veeam Hardened Repository",
        "excerpt":"Introduction Longer answer Other notes Disk snapshots and security E-Series vs. internal RAID Hardened repository volumes on E-Series with primary data copy Relevant E-Series configuration steps Conclusion Introduction The idea behind Veeam Hardened Repository is simple: A Linux box runs the Veeam Data Mover Service (veeamtransport) and the Veeam Immutability...","categories": ["storage"],
        "tags": ["backup","e-series","eseries","hardened","netapp","restore","santricity","veeam"],
        "url": "/2024/01/24/netapp-eseries-as-veeam-hardened-repository.html",
        "teaser": null
      },{
        "title": "Scan NetApp StorageGRID S3 buckets for viruses and malware",
        "excerpt":"Introduction Problem description Getting started with a DIY approach Example A smarter approach Preempting and deleting trouble-causing uploads Consider various limitations Use public cloud to scan StorageGRID buckets mirrored to AWS S3 Optional commercial components Conclusion Introduction Scanning of S3 buckets and their content for viruses and malware is not...","categories": ["automation","storage"],
        "tags": ["antimalware","antivirus","av","malware","netapp","ransomware","s3","scan","storagegrid","virus"],
        "url": "/2024/01/29/antivirus-scanning-for-on-premises-s3.html",
        "teaser": null
      },{
        "title": "How to change NetApp HCI from VMware to alternatives",
        "excerpt":"Introduction Challenges with vSphere 8 on NetApp HCI Alternatives NetApp HCI storage and data migration Summary Appendix A - VirtualBox Appendix B - Using Veeam and Kasten for VM migration Introduction I haven’t heard of any NetApp HCI customers who want to move away from VMware. So “the problem” and...","categories": ["storage","virtualization"],
        "tags": ["hci","hyper-v","linux","netapp hci","proxmox","solidfire","vmware","xcp-ng"],
        "url": "/2024/02/07/migrate-netapp-hci-from-vmware.html",
        "teaser": null
      },{
        "title": "Add NetApp SolidFire iSCSI storage to KVM",
        "excerpt":"Introduction Storage options exposed in Virtual Manager Filesystem directory Physical disk device Preformatted block device iSCSI target LVM mpath ZFS pool Conclusion Introduction Continuing from the previous post on hypervisor OS alternatives for NetApp HCI, this post reviews storage options from KVM with SolidFire. Storage options exposed in Virtual Manager...","categories": ["storage","virtualization","solidfire"],
        "tags": ["hci","kvm","netapp hci","proxmox","solidfire"],
        "url": "/2024/02/11/add-solidfire-storage-from-kvm.html",
        "teaser": null
      },{
        "title": "NetApp StorageGRID on VMware",
        "excerpt":"Introduction Network Servers StorageGRID load balancer OS Storage Flash tier NL-SAS tier DDP vs RAID Groups for object space on storage nodes Maximum storage node capacity for SG SDS Erasure Coding vs 2 Copy policy vSAN as storage backend NetApp E-Series as storage backend StorageGRID pools and grades Storage grades...","categories": ["storage","virtualization"],
        "tags": ["netapp storagegrid","s3","sds","storagegrid"],
        "url": "/2024/02/15/storagegrid-on-vmware.html",
        "teaser": null
      },{
        "title": "VMware license calculator for VVF and VCF",
        "excerpt":"Introduction VMware’s calculator (KB 96426) Example for NetApp HCI Conclusion Introduction Recently I blogged about how NetApp HCI customers can migrate from VMware. As I mentioned in that post, more NetApp HCI users appear to be interested in continuing to use vSphere (either 7 or 8), than in migrating to...","categories": ["virtualization","netapp hci","netapp","hci"],
        "tags": ["broadcom","hci","licensing","netapp hci","vmware"],
        "url": "/2024/02/18/netapp-hci-broadcom-vmware-new-license-calculator.html",
        "teaser": null
      },{
        "title": "Delete old object versions on NetApp StorageGRID",
        "excerpt":"Introduction You may have object versions you don’t want to keep. Or you know you don’t want to keep older versions in some bucket. Why? That’s not important right now. The question is - how? You can use S3 client utilities or S3 API, but you can also configure StorageGRID...","categories": ["storage"],
        "tags": ["ilm","netapp storagegrid","s3","storagegrid","version","versioning"],
        "url": "/2024/02/22/storagegrid-delete-old-object-versions.html",
        "teaser": null
      },{
        "title": "Kafka notifications in NetApp StorageGRID 11.8",
        "excerpt":"Introduction Since 11.8, NetApp StorageGRID supports Kafka notifications in addition to the previous cloud-only AWS SNS notifications. SNS works fine, but it requires access to AWS cloud or using a non-AWS alternative in the cloud or locally. Kafka may therefore be an attractive option for users who already use it,...","categories": ["analytics","storage"],
        "tags": ["confluent","elasticsearch","event","instaclustr","kafka","netapp storagegrid","notifications","storagegrid"],
        "url": "/2024/02/23/storagegrid-notifications-kafka.html",
        "teaser": null
      },{
        "title": "ZFS deduplication with NetApp E-Series",
        "excerpt":"Introduction What’s new with ZFS deduplication ZFS and E-Series Benefits of using ZFS with E-Series Deduplication Compression E-Series models for ZFS with modern deduplication Disk layout and performance sizing ZFS hosts Conclusion Appendix - Example with multiple ISO copies Introduction As we all know, ZFS deduplication still sucks (as of...","categories": ["storage"],
        "tags": ["dedup","efficiency","eseries","fast_dedup","netapp","zfs"],
        "url": "/2024/02/26/zfs-deduplication-netapp-eseries.html",
        "teaser": null
      },{
        "title": "ZFS with NetApp E-Series",
        "excerpt":"Introduction What is E-Series anyway Easy storage management Conclusion Introduction This posts is for Incus (or LXD) or ZFS users interested in offloading some of the work to NetApp E-Series. I’ve written about the reasons why one may want to do that in the post on ZFS deduplication. This posts...","categories": ["storage"],
        "tags": ["eseries","incus","lxd","netapp","zfs"],
        "url": "/2024/02/28/incus-zfs-netapp-eseries.html",
        "teaser": null
      },{
        "title": "Ubuntu 24.04 LTS with NetApp SolidFire",
        "excerpt":"Introduction Create, discover, login Efficiency - zpools on SoliFire vs global SolidFire efficiencies Comparison with XFS and BTRFS Operational and data governance differences between ZFS and “classic” Linux filesystems (XFS, EXT4) ZFS in containers Conclusion NOTE: accounts and passwords from this post are given as examples and not used in...","categories": ["storage"],
        "tags": ["netapp","solidfire","ubuntu","zfs"],
        "url": "/2024/02/29/ubuntu-2404-lts-with-netapp-solidfire.html",
        "teaser": null
      },{
        "title": "Monitor progress and notify of E-Series media scan events",
        "excerpt":"Introduction SANtricity API methods related to scrubbing, scanning, fixing data issues Media scan in Web UI Relevant API methods Implementation Example API polling frequency Manual vs. SANtricity-scheduled media scan jobs How to observe SANtricity-initiated media scan events Conclusion NOTE: accounts and passwords from this post are given as examples and...","categories": ["storage","automation"],
        "tags": ["e-series","media scan","netapp","powershell","santricity"],
        "url": "/2024/03/17/monitoring-notifications-eseries-santricity-media-scan-progress.html",
        "teaser": null
      },{
        "title": "Analyze HTTP logs from NetApp StorageGRID gateway nodes",
        "excerpt":"Introduction Log format What needs to happen Parsing with Grok Result Caveats Why you probably don’t need this (but another team may) Legit requests Non-legit requests Introduction Gateway Nodes provide a dedicated load-balancing interface that S3 and Swift client applications can use to connect to StorageGRID. Load balancing maximizes speed...","categories": ["storage","analytics"],
        "tags": ["gateway","grok","log","logstash","netapp storagegrid","observability","s3","storagegrid","version"],
        "url": "/2024/03/18/storagegrid-nlb-http-logs.html",
        "teaser": null
      },{
        "title": "Filesystem block size used by NetApp StorageGRID",
        "excerpt":"So, what filesystem block size does StorageGRID 11.8 use? It’s yet another of those questions you can answer by yourself. Login to a storage node. List filesystems. admin@DC1-S1:~ $ df Filesystem 1K-blocks Used Available Use% Mounted on overlay 20464208 11002652 8396700 57% / tmpfs 65536 8 65528 1% /dev shm...","categories": ["storage"],
        "tags": ["block size","netapp storagegrid","s3","storagegrid","xfs"],
        "url": "/2024/03/18/storagegrid-storage-node-filesystem-block-size.html",
        "teaser": null
      },{
        "title": "Quickly install NetApp Trident v24.02 on ARM64 Kubernetes",
        "excerpt":"Here we go again… I started building Trident for ARM64 years ago, before it was a thing. Because it wasn’t convenient and I disliked the process (or the documentation - in any case, it wasn’t a good experience), I even started maintaining a patched no-brainer fork repository and published Trident...","categories": ["storage","kubernetes"],
        "tags": ["arm64","kubernetes","netapp","solidfire","trident"],
        "url": "/2024/03/21/netapp-trident-v2402-arm64.html",
        "teaser": null
      },{
        "title": "Velero v1.13 metadata, hooks with NetApp Trident v24.02",
        "excerpt":"Introduction Backup detail enhancements in Velero v1.13 Mapping Velero jobs to SolidFire volume and snapshot objects How many Velero instances for two sites with a SolidFire cluster on each Conclusion Appendix A - configuration details Appendix B - backup and details Appendix C - restore and delete Appendix D -...","categories": ["storage","kubernetes"],
        "tags": ["backup","csi","hooks","restore","snapshot","solidfire","trident","velero"],
        "url": "/2024/03/22/velero-trident-backup-job-details.html",
        "teaser": null
      },{
        "title": "Use Velero with NetApp Verda and Trident CSI",
        "excerpt":"What is Verda Example with Redis Conclusion What is Verda This project aims to help users protect popular Kubernetes applications with NetApp Astra Control by taking app-consistent snapshots, backups, and other techniques. Verda has hook scripts for several popular applications and it works best with NetApp Astra Control. The scripts...","categories": ["storage","kubernetes"],
        "tags": ["backup","csi","hooks","restore","snapshot","solidfire","trident","velero","verda"],
        "url": "/2024/03/23/velero-netapp-verda-scripts-and-trident.html",
        "teaser": null
      },{
        "title": "NetApp SANtricity PowerShell module for E-Series",
        "excerpt":"UPDATE: This outdated module for PowerShell 5.1 may not work with with SANtricity 11.90+. But there’s a new community module that supports PowerShell 7, santricity-powershell. See this post, for exmaple. Get NetApp.SANtricity module for PowerShell 5.1 Install and load Use End Appendix A - Known issues \\\u0026amp; workarounds Get NetApp.SANtricity...","categories": ["storage","automation"],
        "tags": ["devops","e-series","eseries","powershell","santricity","windows"],
        "url": "/2024/03/28/netapp-santricity-powershell-module.html",
        "teaser": null
      },{
        "title": "SSD Cache feature on NetApp SANtricity E-Series",
        "excerpt":"WTH is “SSD Cache” Create SSD cache Configure HDD-based volumes to use SSD Cache Summary API for monitoring UPDATE: See updated post about this. Also, since 2026, E-Series Performance Analyzer gathers SSD Flash Cache metrics. WTH is “SSD Cache” It’s a feature that makes E-Series arrays store frequently accessed data...","categories": ["storage"],
        "tags": ["caching","e-series","eseries","ssd","ssd cache"],
        "url": "/2024/03/29/netapp-eseries-santricity-ssd-read-cache.html",
        "teaser": null
      },{
        "title": "Windows Server 2025 with NetApp SolidFire 12 iSCSI",
        "excerpt":"This is the first of possibly several posts on Microsoft Windows Server 2025 and NetApp SolidFire. (you’re here) Part One: Windows Server 2025 with NetApp SolidFire - getting started Part Two: Windows Server 2025 with NetApp SolidFire 12 iSCSI - snapshots and SQL Server 2022 Part Three: Windows Server 2025...","categories": ["storage","solidfire","automation"],
        "tags": ["devops","hyper-v","iscsi","netapp","powershell","solidfire","sql server","windows"],
        "url": "/2024/03/31/windows-server-2025-with-solidfire-part-one.html",
        "teaser": null
      },{
        "title": "Windows Server 2025 with NetApp SolidFire 12 iSCSI Part Three",
        "excerpt":"This is the second of the posts posts on Microsoft Windows Server 2025 and NetApp SolidFire. Part One: Windows Server 2025 with NetApp SolidFire - getting started Part Two: SQL Server T-SQL and Snapshots - using SolidFire snapshots with SQL Server 2022 (you’re here) Part Three: Hyper-V - using Hyper-V...","categories": ["storage","solidfire","automation","virtualization"],
        "tags": ["hyper-v","iscsi","netapp","solidfire","windows"],
        "url": "/2024/04/01/windows-server-2025-with-solidfire-part-three-hyper-v.html",
        "teaser": null
      },{
        "title": "Windows Server 2025 with NetApp SolidFire 12 iSCSI Part Two",
        "excerpt":"This is the second of the posts posts on Microsoft Windows Server 2025 and NetApp SolidFire. Part One: Windows Server 2025 with NetApp SolidFire - getting started (you’re here) Part Two: SQL Server T-SQL Snapshots - using SolidFire snapshots with SQL Server 2022 Part Three: Windows Server 2025 with NetApp...","categories": ["storage","solidfire","automation"],
        "tags": ["devops","hyper-v","iscsi","netapp","powershell","solidfire","sql server","windows"],
        "url": "/2024/04/01/windows-server-2025-with-solidfire-part-two-sql-server-2022.html",
        "teaser": null
      },{
        "title": "NetApp StorageGRID networks",
        "excerpt":"Introduction Because “security”, I can no longer access my corporate “Web drive” from my personal desktop, which is great if you’re trying to get nothing done. But every now and then it’s nice to share some product details with a prospect without being annoyed by MFA prompts even if you’re...","categories": ["storage"],
        "tags": ["best practices","firewall","netapp","networking","s3","storagegrid"],
        "url": "/2024/04/02/storagegrid-networking.html",
        "teaser": null
      },{
        "title": "Backup NetApp SolidFire's non-Kubernetes volumes with Velero",
        "excerpt":"Intro Using Kubernetes to backup non-Kubernetes volumes Dealing with alien filesystems Workflow for backup of non-K8s volumes on SolidFire using Velero Original-to-clone volume mapping Workflow Clone refresh Kubernetes-related tasks Restores Automation and auto-scaling Summary Intro Over the years I’ve been kind of obsessed with DIY backup. Maybe that’s because SolidFire...","categories": ["storage","automation"],
        "tags": ["backup","netapp","restore","s3","solidfire","trident","velero"],
        "url": "/2024/04/09/solidbackup-velero-backup-non-k8s-volumes-netapp-solidfire-to-s3.html",
        "teaser": null
      },{
        "title": "NetApp E-Series with containerized BeeGFS, NFS, S3",
        "excerpt":"Introduction Reinventing the wheel Components Workflow Expected outcome Next steps Security Quotas and ACLs Monitoring Conclusion Introduction Everyone likes to say their storage platform makes AI easy to automate, get started in no time, and so on. Well, I am 100% sure that is the case with NetApp SolidFire. Related...","categories": ["kubernetes","storage","ai"],
        "tags": ["ai","beegfs","beegfs csi","csi","e-series","eseries","kubernetes","versity"],
        "url": "/2024/04/11/netapp-eseries-containerized-beegfs-nfs-s3-all-in-one.html",
        "teaser": null
      },{
        "title": "EConfig v2",
        "excerpt":"WTF is EConfig? What’s new How I use EConfig DDP BeeGFS Troubles Conclusion Appendix A - BeeGFS sizer WTF is EConfig? EConfig is my site with currently two (unofficial) sizing tools (or utilities, or features, whatever): BeeGFS tool that he map BeeGFS data and metadata capacity requirement to E-Series RAID...","categories": ["storage","projects"],
        "tags": ["beegfs","capacity","ddp","e-series","eseries","netapp","sizing"],
        "url": "/2024/04/23/econfig-update.html",
        "teaser": null
      },{
        "title": "NetApp SolidFire Collector with Grafana 11",
        "excerpt":"You may have heard Grafana 11 is coming out soon. I decided to check if my old SolidFire Collector can work with it. Short answer: it does. A longer answer is below. I could have used the stand-alone Docker version, but I also wanted to make sure the Kubernetes recipe...","categories": ["storage","analytics","projects"],
        "tags": ["grafana","hcicollector","monitoring","netapp","sfc","solidfire"],
        "url": "/2024/04/23/grafana-11-netapp-solidfire-sfc.html",
        "teaser": null
      },{
        "title": "Metrics for NetApp SolidFire backup-to-S3 in InfluxDB and Grafana",
        "excerpt":"Introduction Initiating and monitoring SolidFire backup-to-S3 jobs Initiation Status Progress Completion and result Sending metrics to InfluxDB v1 The little DB that could Kubernetes jobs Conclusion Appendix A - Gauge visualization Appendix B - Grafana alerts Introduction In the previous post I wrote about Grafana 11 (Preview), with which good...","categories": ["storage","analytics"],
        "tags": ["backup","grafana","influxdb","monitoring","netapp","s3","sfc","solidfire"],
        "url": "/2024/04/24/netapp-solidfire-monitor-backup-influx-grafana-11.html",
        "teaser": null
      },{
        "title": "OpenAPI and SolidFire",
        "excerpt":"SolidFire doesn’t have an OpenAPI interface. See here. I never tried to find out why, but looking from the outside it appears that during NetApp HCI time NetApp tried to work out an OpenAPI interface for HCC aka “NetApp HCI management node”, so some indirect and limited use of REST...","categories": ["storage"],
        "tags": ["automation","elementos","json-rpc","jsonrpc","netapp","openapi","solidfire","swagger"],
        "url": "/2024/04/25/openapi-swagger-for-netapp-solidfire.html",
        "teaser": null
      },{
        "title": "Swagger files for NetApp E-Series",
        "excerpt":"If you want to develop or automate E-Series but aren’t always connected, you may want to work offline with Swagger API files. Get them from the array here: General API Swagger JSON file (commonly used): GET /devmgr/v2/swagger SYMbol API Swagger JSON file (rarely used): GET /devmgr/v2/swagger/symbol Then load them to...","categories": ["storage","automation"],
        "tags": ["automation","e-series","netapp","openapi","santricity","swagger"],
        "url": "/2024/04/26/swagger-files-netapp-eseries-arrays.html",
        "teaser": null
      },{
        "title": "Tenant (account) attributes on NetApp SolidFire",
        "excerpt":"It took me a while It took me only 6 years to figure out that NetApp SolidFire account object has user-writable attributes. Volume objects also have attributes, of course, and they’re actively used, for example by NetApp Trident, and by my Set-QoSException module. In this screenshot you can see how...","categories": ["storage","automation"],
        "tags": ["api","automation","netapp","solidfire"],
        "url": "/2024/04/30/netapp-solidfire-account-attributes.html",
        "teaser": null
      },{
        "title": "Towards next SolidFire Collector (SFC)",
        "excerpt":"WTF is SFC? Why bother when no one is using it? Progress so far Conclusion WTF is SFC? It’s a niche monitoring script for NetApp SolidFire that I think originates from pre-NetApp time. Originally it consisted of a Python script for Graphite/StatsD. At NetApp, a 3rd party vSphere monitoring plugin...","categories": ["storage","monitoring","solidfire","projects"],
        "tags": ["grafana","influxdb","monitoring","netapp","performance","solidfire"],
        "url": "/2024/05/03/netapp-solidfire-collector-next.html",
        "teaser": null
      },{
        "title": "Access NetApp SolidFire API with Async IO",
        "excerpt":"Introduction When using Python with SolidFire I usually use SolidFire Python SDK which in turn uses requests and urllib3. One opportunity for performance enhancement with scripts that issue a lot of Get and List API requests is asynchronous access to the SolidFire API. Opportunities should be evaluated in the context...","categories": ["storage","solidfire"],
        "tags": ["api","automation","devops","netapp","performance","solidfire"],
        "url": "/2024/05/04/netapp-solidfire-with-async-http.html",
        "teaser": null
      },{
        "title": "Remove password complexity requirements on Ubuntu 24.04 LTS",
        "excerpt":"Busybodies@work I want 123456 Ending Appendix A: recommended low-quality password settings for pwquality.conf Busybodies@work Because of a bug in 24.04 LTS (Noble) I couldn’t enter some characters such as : in X-Windows, so I wanted to change my password to something simple. But Ubuntu wouldn’t let me set a simple...","categories": ["random"],
        "tags": ["123456","linux","password","ubuntu"],
        "url": "/2024/05/10/remove-password-complexity-ubuntu-2404-lts.html",
        "teaser": null
      },{
        "title": "Use Telegraf to send NetApp SolidFire metrics to InfluxDB",
        "excerpt":"Telegraf for heavy lifting? PoC with PowerShell Conclusion Appendix A - Python version Telegraf for heavy lifting? As I’m still thinking how to move ahead with SFC, I’ve been checking out Telegraf again. I thought maybe I should just use Telegraf instead, so today I’ve been revisiting Telegraf again. This...","categories": ["storage","monitoring","solidfire"],
        "tags": ["grafana","influxdb","monitoring","netapp","performance","powershell","python","solidfire"],
        "url": "/2024/05/20/netapp-solidfire-input-for-telegraf.html",
        "teaser": null
      },{
        "title": "Make use of storage QoS histograms on NetApp SolidFire",
        "excerpt":"Intro About QoS histograms on NetApp SolidFire Request Response What are these things? Bucket naming Should you use QoS histogram information? Role of metrics collection Conclusion Intro As I’ve been working on SFC v2 I’ve been playing with SolidFire’s QoS histograms and I thought I should write a post about...","categories": ["storage","monitoring","solidfire"],
        "tags": ["grafana","histograms","monitoring","netapp","qos","solidfire","storage"],
        "url": "/2024/05/28/netapp-solidfire-volume-qos-histograms.html",
        "teaser": null
      },{
        "title": "SolidFire Collector v2.0.0 is ready",
        "excerpt":"Intro Other objectives What’s new in SFC Rewrite Back-end database change Asynchronous execution Drop SolidFire Python SDK Scheduling and performance improvements Logging improvements QoS Histograms Other usability improvements Dependencies and the messy code Grafana and Python Packaging Security What’s next for SFC Conclusion Demo Intro As I’ve been working on...","categories": ["storage","solidfire","projects","monitoring"],
        "tags": ["api","grafana","monitoring","netapp","sfc","solidfire","visualization"],
        "url": "/2024/05/29/sfc-v2.html",
        "teaser": null
      },{
        "title": "Kubernetes, Trident and SolidFire configuration visibility",
        "excerpt":"Introduction Mapping applications to Kubernetes PVCs with kubectl Mapping PVCs to storage with tridentctl Mapping Trident to SolidFire with scripts or SQL queries SolidFire API vs. external database Using the SolidFire API to enhance configuration mapping Using a database to assist in configuration mapping Assembling replicated iSCSI target names for...","categories": ["kubernetes","solidfire","projects"],
        "tags": ["api","automation","replication","storage"],
        "url": "/2024/06/01/pvc-volume-relationships-in-solidfire-trident-part-1.html",
        "teaser": null
      },{
        "title": "Kubernetes, Trident and SolidFire configuration - part 2",
        "excerpt":"Introduction Use cases Feed Trident volume list to Velero Create backup-to-S3 jobs on SolidFire Set up cross-site replication for PVCs Manage QoS settings Conclusion This series of posts has several parts: Part 1 - Kubernetes, Trident and SolidFire configuration visibility Part 2 - this post Introduction In part 1 of...","categories": ["kubernetes","solidfire","projects"],
        "tags": ["api","automation","replication","storage"],
        "url": "/2024/06/03/pvc-volume-relationships-in-solidfire-trident-part-2.html",
        "teaser": null
      },{
        "title": "Project Longhorny",
        "excerpt":"Introduction What exactly does Longhorny do? Longhorny walk-through Site-level actions Conclusion Demo Introduction An introduction has already been written in Kubernetes, Trident and SolidFire configuration visibility, where I said a tool for managing replication relationships was one of my use cases motivated by the recent progress of scripting/automating Kubernetes-to-SolidFire volume...","categories": ["solidfire","projects"],
        "tags": ["api","automation","replication","storage"],
        "url": "/2024/06/11/introducing-project-longhorny.html",
        "teaser": null
      },{
        "title": "Reporting SolidFire cluster and volume pairing relationships",
        "excerpt":"Introduction This week I released Longhorny, my simple tool for SolidFire volume replication management and while there’s a “list” action for both cluster and volumes, I mentioned that these are meant to list relationships for a Longhorny-supported setup the user is working with, which is 1-to-1 exclusive pairing. Longhorny can...","categories": ["solidfire","projects"],
        "tags": ["api","automation","longhorny","replication","storage"],
        "url": "/2024/06/12/longhorny-cluster-volume-replication-report.html",
        "teaser": null
      },{
        "title": "Monitoring volume replication in NetApp SolidFire",
        "excerpt":"Introduction SolidFire volume replication Failed and not-so-successful approaches Write workload at destination Node throughput Good approaches Sync jobs at destination Volume’s statistics at source What else? All together now! Conclusion Appendix A - replication metrics in SFC Introduction Few weeks ago I saw a question about resolving volume pairing problems...","categories": ["solidfire","projects","monitoring"],
        "tags": ["api","automation","longhorny","replication","sfc","storage"],
        "url": "/2024/06/14/netapp-solidfire-replication-monitoring.html",
        "teaser": null
      },{
        "title": "SFC v2 adds volume replication monitoring",
        "excerpt":"What replication monitoring? What does that mean? What can we see? Other implementation details Grafana aside Summary What replication monitoring? You can read about the topic of SolidFire replication monitoring in the previous post where I explain the background and the related SolidFire API methods. This post is about an...","categories": ["solidfire","projects","monitoring"],
        "tags": ["api","automation","replication","sfc","storage"],
        "url": "/2024/06/15/sfc-adds-volume-replication-monitoring.html",
        "teaser": null
      },{
        "title": "Snapshots and snapshot schedules in NetApp SolidFire",
        "excerpt":"Introduction Slightly confusing SolidFire snapshot schedules Create a schedule Group vs. single One volume, multiple schedules FIFO settings The API Group snapshots and Longhorny Conclusion Appendix A - ListGroupSnapshots Introduction I’m not going to write what snapshots are. On Solidfire they’re thin and efficient in the sense that SolidFire’s global...","categories": ["solidfire","storage","monitoring"],
        "tags": ["api","automation","snapshot","solidfire","storage"],
        "url": "/2024/06/16/snapshot-schedules-in-solidfire.html",
        "teaser": null
      },{
        "title": "Trident QoS policy sucker for SolidFire backend",
        "excerpt":"Pull QoS policy from SolidFire into Trident back-end configuration for solidfire-san Exercise care What does the IOPS really do? What does all this mean? Conclusion Appendix A - sample run Pull QoS policy from SolidFire into Trident back-end configuration for solidfire-san This isn’t some huge idea, but I just thought...","categories": ["solidfire","storage","automation","containers"],
        "tags": ["api","automation","solidfire","storage"],
        "url": "/2024/06/19/trident-policy-sucker-for-solidfire-backends.html",
        "teaser": null
      },{
        "title": "Snapshots and snapshot schedules in SFC v2",
        "excerpt":"Introduction Similarly to the recent pattern where a post on some SolidFire API details is followed by a post on data collection and visualization in SFC, this one is as per the title and follows Snapshots and snapshot schedules in NetApp SolidFire. Towards the end of that earlier post I...","categories": ["solidfire","storage","monitoring"],
        "tags": ["automation","schedule","sfc","snapshot","solidfire"],
        "url": "/2024/06/20/snapshot-and-schedules-in-sfc.html",
        "teaser": null
      },{
        "title": "Increase size of SolidFire volumes paired for replication",
        "excerpt":"Introduction Situation Procedure Kubernetes Conclusion Appendix A - upsize remote and resize in Longhorny Introduction You’ve paired two volumes at the source and the destination cluster, and now you need to grow their size. This post reviews how to do that correctly on SolidFire. Situation Source: volume ID 136 (5GB)...","categories": ["storage","solidfire","automation"],
        "tags": ["api","devops","dr","netapp","powershell","replication","solidfire"],
        "url": "/2024/06/28/growing-solidfire-volumes-paired-for-replication.html",
        "teaser": null
      },{
        "title": "Get SolidFire volume attributes created by Trident, other apps",
        "excerpt":"This series of posts has several parts: Part 1 - Kubernetes, Trident and SolidFire configuration visibility Part 2 - Kubernetes, Trident and SolidFire configuration - part 2 Part 3 - this post Introduction How Trident creates SolidFire volume attributes What’s in volume attributes How to use volume attributes Getting SolidFire...","categories": ["storage","solidfire","automation","kubernetes"],
        "tags": ["api","csi","devops","dr","netapp","replication","solidfire","trident"],
        "url": "/2024/07/02/solidfire-volume-attributes-from-trident-and-other-apps.html",
        "teaser": null
      },{
        "title": "Kubefire for Kubernetes failover/failback with SolidFire",
        "excerpt":"Introduction Kubefire Simplified version of Longhorny focused on Kubernetes Automated replication service for SolidFire replication in a Kubernetes environment Conclusion Appendix A - implementation ideas NOTE: since mid 2026, I only recommend SolidFire CSI for failover/failback. Trident CSI does not support failover/failback. There’s nothing else to recommend or consider. Introduction...","categories": ["storage","kubernetes","solidfire","projects"],
        "tags": ["automation","failback","failover","netapp","python","replication","solidfire","trident"],
        "url": "/2024/07/05/kubefire-for-failover-failback-of-kubernetes-with-solidfire-backend.html",
        "teaser": null
      },{
        "title": "Velero AWS Plugin and SignatureDoesNotMatch nonsense",
        "excerpt":"Introduction Before After Workarounds HTTPS weirdness Conclusion Appendix A - ONTAP S3 backup listing and Velero backup describe Introduction Apparently world improvers from the Velero team applied the latest and greatest AWS S3 feature to Velero Plugin for AWS (i.e. S3) and as people are upgrading, their backup stops working....","categories": ["storage","backup"],
        "tags": ["aws","backup","data protection","netapp","object store","ontap","plugin","s3","storagegrid","velero"],
        "url": "/2024/07/13/velero-aws-plugin-s3-signature-does-not-match-nonsense.html",
        "teaser": null
      },{
        "title": "Rapid PVC provisioning with NetApp Trident and SolidFire",
        "excerpt":"Introduction While browsing random Trident CSI issues I found this one: It took more than 10 minutes to create 200 PVs at once and pod mount them. First of all, it took over 8 minutes to create 200 PVs. And it took about 2 minutes for the pod to mount....","categories": ["storage","kubernetes","automation"],
        "tags": ["csi","python","solidfire","trident"],
        "url": "/2024/07/26/netapp-trident-csi-rapid-volume-provisioning-solidfire.html",
        "teaser": null
      },{
        "title": "Boot OpenShift RCOS from NetApp SolidFire iSCSI target",
        "excerpt":"Introduction How Other SolidFire-related tips Conclusion Introduction I’ll make this a short one because I haven’t actually tried any of this. So, starting with OpenShift 4.16, Red Hat OpenShift can boot RCOS from iSCSI devices. Does SolidFire support that? Simple answer: Who cares! There’s nothing that SolidFire needs to do...","categories": ["storage","kubernetes","automation"],
        "tags": ["iscsi","netapp","openshift","rcos","redhat","solidfire"],
        "url": "/2024/07/31/openshift-ocp-416-iscsi-boot-solidfire.html",
        "teaser": null
      },{
        "title": "Fixing Web UI annoyances with element blocking",
        "excerpt":"While using ehm, a famous S3 server, I got annoyed by this stupid red dot. Yeah, I get it: pay attention to the license. Which I did as always before I downloaded the damn thing. So, what is the purpose of distracting and annoying me with that red dot every...","categories": ["random"],
        "tags": ["minio","red dot","ublock"],
        "url": "/2024/08/04/fixing-ui-annoyance-with-element-blocking.html",
        "teaser": null
      },{
        "title": "Convert NetApp HCI from VMware to Hyper-V",
        "excerpt":"Requirement Workflow Storage considerations Tools Requirement If you have NetApp HCI or SolidFire with vSphere 7 and want to move to Hyper-V, how to do that? For NetApp HCI, the tricky part is compute, which likely isn’t certified for latest Windows Server. I wrote about that here. As far as...","categories": ["storage","solidfire"],
        "tags": ["hyper-v","netapp","netapp hci","solidfire","vsphere"],
        "url": "/2024/08/28/convert-netapp-hci-from-vmware-to-hyperv.html",
        "teaser": null
      },{
        "title": "Using NetApp E-Series Volume Copy",
        "excerpt":"What is a volume created by Volume Copy operation How does it work? Progress Reserve size Reserve location Priority Automating Volume Copy Application-aware snapshots Consistency groups Online vs. offline Volume Copy Comparison with snapshot-based clones Monitoring and logging Conclusion Appendix A - Volume Copy API Get Volume Copy pairing relationship...","categories": ["storage"],
        "tags": ["clone","eseries","netapp e-series","santricity","volume copy"],
        "url": "/2024/10/10/eseries-volume-copy.html",
        "teaser": null
      },{
        "title": "MinIO and Versity S3 GW with tiny object workloads on NetApp E-Series",
        "excerpt":"Introduction The problem Solutions Notes on MinIO Notes on VersityGW Benchmarking and testing VersityGW on scale-out file systems vs Erasure Coding on S3 SDS Tests Results Observations Conclusion Appendix - additional tests and observations Introduction Everyone knows what MinIO is and everyone should know what VersityGW is, so I won’t...","categories": ["storage","performance"],
        "tags": ["eseries","minio","netapp","s3","versity","versitygw"],
        "url": "/2024/10/14/minio-versitygw-s3-performance-netapp-ef-series.html",
        "teaser": null
      },{
        "title": "InfluxDB 3 Core Alpha available for testing",
        "excerpt":"Introduction What’s backwards compatible and what’s not in InfluxDB 3 Evaluate with E-Series Performance Analyzer Other details Conclusion Appendix A - Example Appendix B: admin token reset Update (2025/04) Update (2025/06) Introduction When I forked E-Series Performance Analyzer (EPA), I didn’t want to waste time on InfluxDB 2 because that...","categories": ["storage","monitoring"],
        "tags": ["epa","eseries","monitoring","netapp","performance","sfc","solidfire"],
        "url": "/2025/01/24/influxdb-3-core-alpha.html",
        "teaser": null
      },{
        "title": "Minimal Prometheus Exporter with ONTAP Harvest",
        "excerpt":"Introduction Approach Steps One or more instances Prepare your box Clone Harvest repo or download pre-built container image Create ONTAP management user with minimal API access Create minimal template for Prometheus Exporter Use harvest.yml to generate harvest.yml Annnnd … action Scrape Security Power users Conclusion Appendix A - demo video...","categories": ["storage","monitoring"],
        "tags": ["harvest","netapp","ontap","prometheus"],
        "url": "/2025/02/17/minimal-prometheus-exporter-with-ontap-harvest.html",
        "teaser": null
      },{
        "title": "Cloudera Base with NetApp E-Series",
        "excerpt":"Introduction Reference architectures High-level design and best practices What’s new in Cloudera Base Deployment topology Sizing and hardware selection Failure handling Operating system best practices Networking and security Example topologies Third party filesystems Storage Scale with E-Series FAQs Introduction First off, NetApp doesn’t validate or certify E-Series for Cloudera. Maybe...","categories": ["storage","analytics"],
        "tags": ["cloudera","eseries","hadoop","netapp","s3"],
        "url": "/2025/04/16/cloudera-with-netapp-e-series.html",
        "teaser": null
      },{
        "title": "ThinkParQ BeeGFS v8 with NetApp E-Series",
        "excerpt":"Introduction Data tiering with pools ZFS BeeGFS snapshots Role of snapshots Cognitive overhead of ZFS BeeGFS copy tool Remote storage File-system events File index Monitoring Conclusion Introduction BeeGFS version 8 recently came out and I wanted to celebrate that with a post that goes through new and underappreciated features of...","categories": ["storage","analytics"],
        "tags": ["ai","beegfs","compression","deduplication","e-series","efficiency","embedding","indexing","netapp","rag","tiering","vector","zfs"],
        "url": "/2025/05/17/beegfs-v8-netapp-e-series-indexing-tiering-workflows.html",
        "teaser": null
      },{
        "title": "Build NetApp SolidFire MCP server",
        "excerpt":"UPDATE (2026/12): Get the real thing here. Introduction MCP Use cases? Get, set, and security Conclusion Additional reading Introduction I noticed some storage vendors have been highlighting their “commitment” to AI by posting about their MCP servers. I’ve received zero queries about GenAI, AIOps and such in the context of...","categories": ["storage","ai","solidfire"],
        "tags": ["agent","ai","mcp","netapp","solidfire"],
        "url": "/2025/05/20/get-started-with-netapp-solidfire-mcp-server.html",
        "teaser": null
      },{
        "title": "OPEA AI with NetApp E-Series",
        "excerpt":"Introduction What is the OPEA project The stack Docker vs. Kubernetes Where’s the storage? E-Series storage and solution stack for OPEA Multi-tenancy Conclusion Introduction NetApp and OPEA (Open Platform for Enterprise AI) recently announced a joint solution. In this post I’ll describe how an OPEA \u0026amp; E-Series can work together....","categories": ["storage","ai"],
        "tags": ["ai","beegfs","e-series","netapp","opea","rag"],
        "url": "/2025/05/21/opean-ai-with-netapp-eseries.html",
        "teaser": null
      },{
        "title": "Windows Server 2025 with NetApp SolidFire",
        "excerpt":"I wrote about Windows Server 2025 here. Anyway, since I’ve already installed the same product again, there’s another update so I’ll blog about that as well. What we’re dealing with? A Windows Server 2025 VM (this specific build, if you’re curious) I installed for this purpose. And a NetApp SolidFire...","categories": ["storage","solidfire"],
        "tags": ["2025","iscsi","netapp","server","solidfire","windows"],
        "url": "/2025/05/22/windows-2025-netapp-solidfire.html",
        "teaser": null
      },{
        "title": "Data pipelines with ThinParQ BeeGFS and NetApp E-Series",
        "excerpt":"Introduction BeeGFS file-system events and indexes Dispatch jobs for data operations Near real-time vs scheduled processing Near real-time data workflows Scheduled batch jobs Scalability of real-time processing NetApp DatOps Toolkit (DOT) The need for “AI reference stack” Road to bloat Databases CSI driver for E-Series Two- or three-server node database...","categories": ["storage","ai","analytics"],
        "tags": ["ai","analytics","beegfs","data pipeline","e-series","mlops","netapp","rag","reference","spark","stack","thinkparq","tr-4890"],
        "url": "/2025/05/23/beegfs-data-pipeline.html",
        "teaser": null
      },{
        "title": "Simple file share and S3 analytics and MCP ops",
        "excerpt":"Introduction SMB and NFS data migration Shell scripts and utilities XCP Elaborate schemes Enterprise software Example: SMB share S3 reporting and replication Example: S3 usage reporting Combined file and object shares Conclusion Demo Introduction Sometimes storage admins have challenges related to data movement, such as moving stuff from A to...","categories": ["storage","ai","analytics"],
        "tags": ["analytics","enumeration","indexing","mcp","netapp","scanning"],
        "url": "/2025/06/05/simple-filesystem-and-s3-analytics-and-mcp.html",
        "teaser": null
      },{
        "title": "What is MinIO up to these days?",
        "excerpt":"“Adjustments” Latest and greatest: “breaking changes” Are you telling me there’s a chance? Thoughts Risk and commercial issues Technical side Alternatives Risk of forks Conclusion Appendix A: viable forks “Adjustments” Last summer MinIO made an attempt to annoy us freeloaders, but I doubt that did them much good. But that...","categories": ["storage"],
        "tags": ["aistor","minio","s3"],
        "url": "/2025/06/06/whats-minio-up-to.html",
        "teaser": null
      },{
        "title": "Speed up PowerShell startup time on Linux with environment",
        "excerpt":"Problem Background Solution(s) Epilogue Problem Recently, whenever I ran a PowerShell script, it’s seemed a bit slow. PowerShell 7.4 and 7.5 Ubuntu LTS 24.04 I executed those from Bash so I didn’t really think much of it, except that it seemed a bit slow which was probably “some snapd or...","categories": ["random"],
        "tags": ["automation","linux","powershell"],
        "url": "/2025/06/07/powershell-linux-long-startup-time-history-file.html",
        "teaser": null
      },{
        "title": "Improved pipelines with BeeGFS FS Event Notifications in v8",
        "excerpt":"Introduction What’s new in BeeGFS file-system events in BeeGFS v8 Dude, where’s my gRPC server? Can BeeGFS watch server, erhm, client, drop messages File-system notification messages Use case: data pipeline for StorageGRID Advantages Limitations Scheduled scanning Performance (and security) Bonus lightweight approach with Web hooks Bonus use case: data pipeline...","categories": ["storage","ai","analytics"],
        "tags": ["beegfs","clamav","eseries","netapp","pipeline","s3"],
        "url": "/2025/06/15/pipeline-with-beegfs-file-system-notifications-v2.html",
        "teaser": null
      },{
        "title": "SFC (SolidFire Collector) 2.1",
        "excerpt":"Introduction SFC 2.1 Queries Summary Introduction tldr; My SolidFire metrics collector, SFC, was posted to Github last year. v2 was a complete rewrite; I changed back-end to InfluxDB 1, made performance improvements so that it could scale to mid-sized clusters (or better), and eliminated SolidFire SDK As I’ve blogged at...","categories": ["solidfire","storage","projects"],
        "tags": ["grafana","monitoring","python","solidfire"],
        "url": "/2025/06/18/sfc-2-dot-1.html",
        "teaser": null
      },{
        "title": "Data pipeline with BeeGFS FS Event Notifications and Versity S3 Gateway",
        "excerpt":"Background Why this is cool Catches File/object duality considerations Conclusion Demo Background For the context, see “Improved pipelines with BeeGFS FS Event Notifications in v8” where I build on top of an earlier approach to scalable S3 anti-virus scanning from some time ago, and discover that BeeGFS file-system event notifications...","categories": ["storage","ai","analytics"],
        "tags": ["beegfs","clamav","eseries","netapp","pipeline","s3","versity"],
        "url": "/2025/06/22/data-pipeline-with-beegfs-file-system-notifications-and-versity-s3-gateway.html",
        "teaser": null
      },{
        "title": "Do we need a NetApp SolidFire plugin for Proxmox",
        "excerpt":"Who wants it and why? Perl for the win! Features Effort Appendix A: what works and how Appendix B: observations, problems, solutions Appendix C: why I don’t want a SolidFire plugin for PVE Appendix D: Corosync 101 for casual users “Any headline that ends in a question mark can be...","categories": ["storage","solidfire"],
        "tags": ["iscsi","netapp","proxmox","solidfire"],
        "url": "/2025/06/24/initial-exploration-solidfire-proxmox-plugin.html",
        "teaser": null
      },{
        "title": "Connecting to SolidFire from PowerShell 7.5",
        "excerpt":"Error I get this in PowerShell 7.5 on Linux (also on 7.4). Connect-SFCluster: Could not load file or assembly 'System.Net.Http.WebRequest, Version=4.0.0.0, Culture=neutral, PublicKeyToken=b03f5f7f11d50a3a'. The system cannot find the file specified. It’s probably due to System.Net.Http.WebRequest removed from the recent .NET packages (after being deprecated for a while before that). Fuhgeddaboudit...","categories": ["automation","solidfire"],
        "tags": ["netapp","powershell","solidfire"],
        "url": "/2025/06/29/solidfire-with-powershell-7.html",
        "teaser": null
      },{
        "title": "SolidFire backup to disk with Versity S3 Gateway",
        "excerpt":"This is more appropriate for a tweet, but anyway… I’ve blogged about SolidFire’s rather basic “backup to S3” feature many times. As far as S3 targets are concerned, I’ve tried a bunch, including experiments with S3 storage appliance compression vs. source-side (that is, SolidFire) compression (I quite liked that thought,...","categories": ["storage","solidfire"],
        "tags": ["backup","netapp","s3","solidfire","versity"],
        "url": "/2025/06/30/solidfire-backup-to-disk-with-versity-s3-gateway.html",
        "teaser": null
      },{
        "title": "Firemox - an anti-plugin for Proxmox PVE with NetApp SolidFire",
        "excerpt":"Background Firemox What it does, and doesn’t (Stopping) scope creep Known issues and limitations Conclusion Demo and source code Appendix A: Feature creep continues (2025/07/09) Background In “Do we need a NetApp SolidFire plugin for Proxmox” in looked into storage plugins for Proxmox and explained why I didn’t like the...","categories": ["automation","solidfire","virtualization","projects"],
        "tags": ["netapp","powershell","proxmox","pve","solidfire"],
        "url": "/2025/07/07/firemox.html",
        "teaser": null
      },{
        "title": "The shocking truth about SolidFire ModifySchedule method",
        "excerpt":"Introduction Show me Why? Thoughts Conclusion Introduction As I was trying to add snapshot-related feature to Firemox (see previous post, my Proxmox-SolidFire console thing) I was shocked about the true distinction between Group and “standard” snapshots in SolidFire. And it shocked me enough to motivate me to blog about it....","categories": ["automation","solidfire"],
        "tags": ["api","consistency group","group snapshot","netapp","snapshot","solidfire"],
        "url": "/2025/07/09/the-shocking-truth-about-createschedule.html",
        "teaser": null
      },{
        "title": "S3 vector search - DIY vs AWS S3 Vectors",
        "excerpt":"This is a two-part post: Part 1 - S3 vector search: S3 vector search - DIY vs AWS S3 Vectors (this post) Part 2 - S3 vector search: S3 GO NATS! The first part is a rant against current approaches. The second will show a DIY approach. Introduction AWS S3...","categories": ["storage","ai"],
        "tags": ["database","elasticsearch","embedding","knn","netapp","s3","s3 vectors","search","similarity","vector"],
        "url": "/2025/07/18/s3-vector-search-01-analysis.html",
        "teaser": null
      },{
        "title": "S3 GO NATS!",
        "excerpt":"Part 1 - S3 vector search: S3 vector search - DIY vs AWS S3 Vectors Part 2 - S3 vector search: S3 GO NATS! (this post) The first part was a rant against the current (or you might say emerging) approaches. This part attempts to demonstrate why not all but...","categories": ["storage","ai"],
        "tags": ["database","elasticsearch","embedding","instaclustr","knn","netapp","opensearch","s3","s3 vectors","search","similarity","vector"],
        "url": "/2025/07/23/s3-vector-search-02-diy.html",
        "teaser": null
      },{
        "title": "Updated Terraform provider for SolidFire",
        "excerpt":"Introduction What’s new in 2025 Next steps Introduction Prior to NetApp’s acquisition SolidFire had a Terraform provider for SolidFire for internal use. It was posted on Github, but never promoted to external users. After SolidFire got acquired, I fought for it to be adopted and kept around as a “community”...","categories": ["automation","solidfire","projects"],
        "tags": ["hcl","netapp","solidfire","terraform"],
        "url": "/2025/07/25/terraform-solidfire-provider-update.html",
        "teaser": null
      },{
        "title": "SolidFire Gateway for Windows Admin Center 2025",
        "excerpt":"Introduction What it is What it does IIS Setup Why this matters What about it? Conclusion Appendix: Introduction Yet another “extra gloves” flashback today. I won’t say who I think “Dumber” is, but I have a very accurate list of suspects. What it is SolidFire WAC Gateway is an API...","categories": ["automation","solidfire","projects"],
        "tags": ["hyper-v","netapp","solidfire","windows","windows admin center"],
        "url": "/2025/07/26/solidfire-windows-admin-center-gateway.html",
        "teaser": null
      },{
        "title": "SolidFire Extension for Windows Admin Center 2025",
        "excerpt":"Introduction Walk-through And now… Conclusion Appendix A: demo Animated GIF (no playback control) Video demo with voice-over Introduction Continuing our “Dumb \u0026amp; Dumber in Tech” series, I’m pleased to report that I can add another episode following that SolidFire WAC Gateway post. I’ve kept cracking and have something to share....","categories": ["automation","solidfire","projects"],
        "tags": ["hyper-v","netapp","solidfire","windows","windows admin center"],
        "url": "/2025/07/30/solidfire-windows-admin-center-extension.html",
        "teaser": null
      },{
        "title": "Got binged in July 2025",
        "excerpt":"I don’t track users (see Privacy page), don’t have ads and don’t care about “likes” or “followers”, but generally I want my content to be in search engine indexes for discoverability. That is especially the case since I don’t “advertise” blog and don’t spam social media with links, so search...","categories": ["meta","random"],
        "tags": [],
        "url": "/2025/08/11/bing-index-issue.html",
        "teaser": null
      },{
        "title": "E-Series Performance Analyzer (EPA) v4 beta",
        "excerpt":"Introduction EPA 4 EPA Collector-specific Details related to storage requirements What’s next Appendix A: updates Introduction In 2023 I forked the dead (archived) E-Series Performance Analyzer (EPA) v3 to make sure it remains usable and improve it. I accomplished all of the goals I set for it at the time:...","categories": ["e-series","storage","projects"],
        "tags": ["e-series","epa","grafana","monitoring","netapp","performance"],
        "url": "/2025/08/11/epa-4-beta.html",
        "teaser": null
      },{
        "title": "E-Config v2 updated for QLC drives",
        "excerpt":"Introduction I don’t write much about E-Config (see it in Projects), but among my projects I like, this is one of the few that I use on a regular basis. I also like Firemox very much, for example, but I haven’t used it since I posted the source code to...","categories": ["e-series","storage","projects"],
        "tags": ["ddp","e-series","qlc","raid6","sizing"],
        "url": "/2025/08/20/econfig-v2-updates.html",
        "teaser": null
      },{
        "title": "EPA version 3.4.0",
        "excerpt":"How it started … This came as a little unexpected detour in my recent attempts to upgrade E-Series Performance Analyzer to version 4. Surprisingly, this “simple” refresh from 3.3 to 3.4 took me several days of work. I still can’t believe it. I mean, I couldn’t believe it after 2...","categories": ["e-series","storage","projects"],
        "tags": ["e-series","grafana","monitoring"],
        "url": "/2025/08/24/epa-version-3-dot-4.html",
        "teaser": null
      },{
        "title": "EPA version 3.4.1",
        "excerpt":"What’s new in EPA v3.4.1 3.4.0 was released days ago but based on user feedback this week, two micro-features have been added in version 3.4.1. Include metrics If you don’t need all of the metrics that EPA 3 collects, you can specify just a subset and keep your InfluxDB v1...","categories": ["e-series","storage","projects"],
        "tags": ["e-series","grafana","monitoring"],
        "url": "/2025/08/27/epa-version-3-dot-4-dot-1.html",
        "teaser": null
      },{
        "title": "EPA version 3.5.0",
        "excerpt":"What’s new in EPA v3.5.0 Several small features have been added in E-Series Performance Analyzer version 3.5.0. Like with some of the changes in 3.4, I’d already added some of them in version 4 (currently in public beta), so I again wasted some time repeating the same thing. At this...","categories": ["e-series","storage","projects"],
        "tags": ["e-series","grafana","influxdb","monitoring"],
        "url": "/2025/08/31/epa-version-3-dot-5.html",
        "teaser": null
      },{
        "title": "SolidFire Collector v2.1.0",
        "excerpt":"SFC v2.1.0 I wrote about SFC 2.1 here, which was in June when Collector and a simple Grafana dashboard (with InfluxQL queries) were done. Since then, nothing new has happened with Collector features, but I was busy with other projects and I thought maybe someone would want to test and...","categories": ["solidfire","storage","projects"],
        "tags": ["e-series","grafana","influxdb","monitoring"],
        "url": "/2025/09/04/sfc-solidfire-collector-v2-dot-1-dot-0.html",
        "teaser": null
      },{
        "title": "SolidFire WAC Gateway Client (PowerShell)",
        "excerpt":"SolidFire WAC Gateway As a reminder, SolidFire Windows Admin Center (WAC) Gateway is an API gateway for SolidFire that runs on IIS and enables Windows authentication with advanced authorization. You can see it under (1) here: I wrote about it here. You can see it in action (video demo) here....","categories": ["solidfire","storage","projects"],
        "tags": ["gateway","powershell","solidfire","wac"],
        "url": "/2025/09/08/solidfire-wac-gateway-client-powershell.html",
        "teaser": null
      },{
        "title": "Containerized BeeGFS with NFSv4 and S3",
        "excerpt":"Introduction Almost a year and a half ago I blogged about a combined dockerized BeeGFS/NFS/S3 stack for E-Series. As anyone who follows this blog can notice, I haven’t been idle… The idea was meant mostly for dev/test environments and as such I put in on a lower-priority personal wish list....","categories": ["netapp","storage","projects","ai"],
        "tags": ["beegfs","e-series","gateway","netapp","nfs","s3","versity"],
        "url": "/2025/09/12/beegfs-nfs-s3-for-dev-test-edu-edge.html",
        "teaser": null
      },{
        "title": "MCP Server for NetApp E-Series arrays",
        "excerpt":"Introduction As I’m gradually getting out of “EPA hell” (weeks of work on E-Series Performance Analyzer 3 and 4), I’m thinking about other things I could do. Months ago I created a simple proof-of-concept MCP server for SolidFire, then another, slightly more featured one for file system analytics, and I’ve...","categories": ["netapp","storage","projects","ai"],
        "tags": ["agents","ai","automation","e-series","mcp","netapp"],
        "url": "/2025/09/13/mcp-for-netapp-eseries.html",
        "teaser": null
      },{
        "title": "E-Series SANtricity Collector (ESC 4)",
        "excerpt":"Introduction It’s been a while since I posted EPA 4 beta - almost eight weeks by now. As usual, I’ve received a ton of feedback (zilch) from our fanatical Open Source community, so time has come to simply tag that last beta commit and release. Well, not really. What happpened...","categories": ["netapp","storage","projects"],
        "tags": ["ai","e-series","epa","influxdb","netapp","prometheus"],
        "url": "/2025/10/07/ecp-eseries-performance-analyzer-aka-collector.html",
        "teaser": null
      },{
        "title": "E-Series Performance Analyzer v3.5.1",
        "excerpt":"EPA v3.5.1 E-Series Performance Analyzer aka EPA v3.5.1 was released today. Unresolved E-Series system failure events are now exported as Prometheus alets InfluxDB was updated to latest and greatest 1.12.2 Minor optimization of docker-compose.yml Unresolved or “active” system failures were already gathered in 3.5.0 and before, but they weren’t exported...","categories": ["netapp","storage","projects"],
        "tags": ["e-series","epa","netapp","prometheus"],
        "url": "/2025/10/08/epa-3.5.1.html",
        "teaser": null
      },{
        "title": "StorageGRID Branch Buckets and Read Cache",
        "excerpt":"Introduction This posts talks about two new features in NetApp StorageGRID 12.0: branch buckets and S3 cache. From what I’ve seen and heard so far, some seem rather confused by all this and aren’t sure what it all means… Here’s what I think it means. Branch what? Yeah. That’s what...","categories": ["netapp","storage","analytics"],
        "tags": ["beegfs","beeond","e-series","eseries","netapp","object","s3","storagegrid"],
        "url": "/2025/10/09/storagegrid-s3-cache-branch-buckets.html",
        "teaser": null
      },{
        "title": "Post-Quantum API proxy for E-Series and SolidFire",
        "excerpt":"Introduction Do we want PQC on API endpoints? Yes! When do we want it? Now!!! Are E-Series and SolidFire API endpoints already vulnerable? Unlikely so. SolidFire may seem less of a problem because it’s going end-of-support relatively soon, but that way of thinking is entirely wrong. It is less of...","categories": ["netapp","storage","projects"],
        "tags": ["e-series","netapp","post-quantum","pq","pqc","security","solidfire","storagegrid"],
        "url": "/2025/10/10/post-quantum-crypto-proxy-for-solidfire-eseries-api.html",
        "teaser": null
      },{
        "title": "TAPOUT - MCP server for ONTAP to E-Series migration",
        "excerpt":"Introduction This is another of MCP-related posts about E-Series. My first MCP server for E-Series, Easy-E is about using MCP and AI agents to evaluate the suitability and effectiveness of various Disk Group/Pool and LUN configuration approaches for workloads that can benefit from micro-management. We want that when dealing with...","categories": ["netapp","storage","projects","ai"],
        "tags": ["agents","ai","automation","e-series","iscsi","mcp","netapp"],
        "url": "/2025/10/15/mcp-tapout.html",
        "teaser": null
      },{
        "title": "E-Series SANtricity Web UI lockout",
        "excerpt":"Lockout feature The SANtricity lockout feature is good, but the poor documentation often makes it annoying. You can configure it the way you want in SANtricity API. From the Web UI go to API documentation (Swagger) or use some API client. Confusingly, some lockout settings are in Administration, others in...","categories": ["netapp","storage"],
        "tags": ["e-series","lockout","santricity"],
        "url": "/2025/12/05/eseries-santricity-lockout.html",
        "teaser": null
      },{
        "title": "Resource Provisioning on E-Series SANtricity",
        "excerpt":"Introduction What the heck is “resource provisioning” (or RP, for short) on SANtricity? From the documentation: Resource Provisioning is a feature available in the EF300 and EF600 storage arrays, which allows volumes to be put in use immediately with no background initialization process. This doesn’t mean that non-RP volumes are...","categories": ["netapp","storage"],
        "tags": ["e-series","netapp","santricity"],
        "url": "/2025/12/17/eseries-santricity-resource-provisioned-vols-groups-pools.html",
        "teaser": null
      },{
        "title": "Kinetica with NetApp E-Series",
        "excerpt":"WTH is Kinetica? According to TFM for version 7.2: Kinetica is a scalable database for real-time analysis on large and streaming datasets. Kinetica’s vectorized processing delivers faster analytics than traditional databases, with the flexibility and ease of use of a relational database. Very well! Let’s see about its storage and...","categories": ["netapp","storage"],
        "tags": ["database","e-series","kinetica","netapp","santricity","vector"],
        "url": "/2025/12/22/kinetica-with-netapp-eseries.html",
        "teaser": null
      },{
        "title": "Reautomating E-Series",
        "excerpt":"Introduction This page summarizes what’s available in terms of NetApp E-Series SANtricity plugins and integrations to make it easier for new builders and contributors to get started. E-Series integrations Discharged/MIA/AWOL: Openstack Cinder: gone from NetApp Cinder since Rocky Kubernetes CSI: gone from NetApp Trident in v22.04 (disabled in v20.07) PowerShell...","categories": ["netapp","storage"],
        "tags": ["api","automation","e-series","netapp","santricity"],
        "url": "/2025/12/22/reautomating-eseries.html",
        "teaser": null
      },{
        "title": "This blog in 2025",
        "excerpt":"This blog in 2025 I can’t resist and have to make some comments on general “blogosphere” in 2025. AI was a big topic among not-for-profit bloggers this year. Some concerns that I’ve observed among bloggers: Bots and scraping can consume more resources than actual users. Valid concern. This was bad...","categories": ["meta"],
        "tags": ["blog","meta","projects"],
        "url": "/2025/12/22/this-blog-in-2025.html",
        "teaser": null
      },{
        "title": "Trident concurrency with SolidFire",
        "excerpt":"Here I blogged about the speed of PVC provisioning of PVCs with Trident and SolidFire. If you’re interested in BeeGFS CSI and Nomad CSI (as opposed to Kubernetes), check this post. Lately there’s a new “concurrency” feature in NetApp Trident CSI. To enable it, install with --enable-concurrency. sean@s159:~/trident-installer$ ./tridentctl -n...","categories": ["storage","solidfire","kubernetes"],
        "tags": ["kubernetes","netapp","solidfire","storage"],
        "url": "/2025/12/24/trident-enable-concurrency-solidfire.html",
        "teaser": null
      },{
        "title": "Ceph with NetApp E-Series",
        "excerpt":"PART 1 - Ceph with E-Series (this post) PART 2 - Rook Ceph on Kubernetes backed by E-Series Introduction Once upon a time, NetApp E-Series had this nicely documented in Technical Reports (“TR”). Almost a decade later those are less relevant, but still useful if you want to read the...","categories": ["storage","eseries"],
        "tags": ["ceph","netapp","santricity","storage","tr-4549"],
        "url": "/2025/12/28/ceph-with-netapp-eseries.html",
        "teaser": null
      },{
        "title": "Python client library for E-Series SANtricity",
        "excerpt":"Introduction Reautomating E-Series gives an overview of SANtricity automations and integrations in recent years. In order to get some of those integrations back, we first need to un-cripple SANtricity automation at lower levels. Python remains a great tool for those building blocks. The abandoned (2016) SANtricity SDK for Python 2...","categories": ["storage","eseries"],
        "tags": ["cli","library","netapp","python","santricity","storage"],
        "url": "/2025/12/29/santricity-client.html",
        "teaser": null
      },{
        "title": "Ansible community collection for NetApp SolidFire",
        "excerpt":"Introduction I’m not a big fan of Ansible, so I rarely blog about it. Recently, however, while building a better mouse trap I decided to check the SSolidFire collection. Lo and behold - the damn thing was shelved in 2023! See here. Archive mode, baby! Collection community.solidfire Yes, it’s available....","categories": ["storage","automation","solidfire"],
        "tags": ["ansible","devops","netapp","python","solidfire","storage"],
        "url": "/2026/01/04/ansible-community-solidfire.html",
        "teaser": null
      },{
        "title": "How to actually get started with E-Series SANtricity SMcli",
        "excerpt":"Introduction Reautomating E-Series has more about SANtricity automations and integrations in recent years. In order to address some of those issues last week I created a minimal SANtricity client library for Python and explained its advantages. This week I’ve decided to check out SMcli to see what it’s about. I’ve...","categories": ["storage","eseries"],
        "tags": ["cli","netapp","santricity","smcli","storage"],
        "url": "/2026/01/05/eseries-santricity-smcli-client.html",
        "teaser": null
      },{
        "title": "santricity-powershell for Day 1+ E-Series automation",
        "excerpt":"Introduction Reautomating E-Series has more about SANtricity automations and integrations in recent years. As you can see there, SANtricity used to have a thick PowerShell module and it was closed source (a mistake), so once they stopped maintaining it it was “game over, man, game over” for anyone who used...","categories": ["storage","eseries"],
        "tags": ["cli","eseries","module","netapp","powershell","santricity","storage"],
        "url": "/2026/01/06/eseries-santricity-powershell.html",
        "teaser": null
      },{
        "title": "Windows ODX with E-Series SANtricity",
        "excerpt":"Introduction Windows Offloaded Data Transfer (ODX) is a Windows host equivalent of VMware’s VAAI. You actually don’t have to do anything in order to be able to use it with E-Series arrays because it’s enabled by default. But if it doesn’t work, you may want to ensure that it’s enabled....","categories": ["storage","eseries"],
        "tags": ["netapp","odx","santricity","storage","vaai"],
        "url": "/2026/01/10/eseries-santricity-odx-vaai.html",
        "teaser": null
      },{
        "title": "E-Series and MinIO AIStor Enterprise Lite patterns",
        "excerpt":"Introduction I’ve written about the MinIO rug pull (at first gradually, then (maintenance mode and AIStor announcement) suddenly) and also on MinIO with E-Series. So, why again? After what looks like the final cripplening, formerly freeloading customers are left with the following options: Non-commercial registration-ware also known as MinIO AIStor...","categories": ["storage","eseries"],
        "tags": ["aistor","minio","netapp","santricity","storage"],
        "url": "/2026/01/10/minio-aistor-eseries-patterns.html",
        "teaser": null
      },{
        "title": "Windows Server 2025 and Hyper-V with NetApp E-Series",
        "excerpt":"Introduction NetApp E-Series is a great shared storage platform for Windows Server 2025 integrations, whether it’s Hyper-V, SQL Server or other. You may find about it … nowhere, but the usual SANtricity stuff applies very much: Excellent performance (both throughput and latency, both single and multi-volume) Very good price/performance ODX...","categories": ["storage","eseries"],
        "tags": ["e-series","eseries","hyper-v","iscsi","netapp","nvme","santricity","server","storage","windows server"],
        "url": "/2026/01/11/windows-hyper-v-netapp-eseries-santricity.html",
        "teaser": null
      },{
        "title": "Change disk group's RAID level on NetApp E-Series",
        "excerpt":"Introduction SANtricity calls them “volume groups”, I call them “disk groups”. That is also incorrect, but less so - you can have a RAID 0 disk “group” of just 1 disk, but that’s rare, though. But many E-Series users have single-volume disk groups, so calling those “volume groups” is often...","categories": ["storage","automation"],
        "tags": ["api","disk group","e-series","eseries","powershell","python","santricity","volume group"],
        "url": "/2026/01/14/e-series-disk-group-vg-raid-level-change.html",
        "teaser": null
      },{
        "title": "NetApp E-Series single volume and consistency group clones",
        "excerpt":"UPDATE: If you just want to use this workflow, see santricity-powershell adds single volume snapshots and clones. You can extract the steps from this or make an enhancement request for santricity-client Introduction Years ago I created a marathon-post on SANtricity snapshots and consistency groups. Not the most pleasant topic even...","categories": ["storage","automation"],
        "tags": ["api","cg","clone","consistency group","e-series","eseries","powershell","python","santricity","snapshot"],
        "url": "/2026/01/14/e-series-santricity-clones-consistency-group-clones.html",
        "teaser": null
      },{
        "title": "E-Series SANtricity Go client for Day 1+ operations",
        "excerpt":"Introduction Reautomating E-Series has the background. Since less than four weeks ago, I’ve “hand-crafted” a santricity-client (Python) and santricity-powershell (PowerShell) and have some other things “cooking”. Do we also need a Go language client? Of course we do. Do we have the resources? Let’s find out. santricity-go There are several...","categories": ["netapp","storage"],
        "tags": ["api","automation","cli","e-series","go","golang","netapp","santricity"],
        "url": "/2026/01/15/santricity-go-language-library-cli.html",
        "teaser": null
      },{
        "title": "NetApp E-Series SANtricity Terraform Provider",
        "excerpt":"Introduction As I’ve been saying, we need to build building blocks first and then we can have fun. If you read that post and some of the other recent posts, the building blocks are now in place and the hard part is done. Bbbut E-Series… “As we all know, E-Series...","categories": ["netapp","storage"],
        "tags": ["api","automation","e-series","go","golang","netapp","opentofu","pulumi","santricity","terraform"],
        "url": "/2026/01/16/eseries-santricity-terraform-provider.html",
        "teaser": null
      },{
        "title": "Big data \u0026 analytics patterns for NetApp object \u0026 block",
        "excerpt":"Introduction The post StorageGRID Branch Buckets and Read Cache is a rant about patterns for the NetApp storage products in analytics and big data environments. I didn’t do a good job illustrating those at the time, so this post will add hopefully better depictions along with some comments. Application, rack...","categories": ["netapp","storage"],
        "tags": ["analytics","big data","e-series","netapp","s3","santricity","storagegrid"],
        "url": "/2026/01/16/santricity-eseries-datalake-storage.html",
        "teaser": null
      },{
        "title": "NetApp E-Series SANtricity CSI",
        "excerpt":"Introduction Having built some building blocks we can now have nice things, such as a proper CSI driver for E-Series. If you’re ignorant about E-Series and wonder whey someone would want a CSI driver for it, you can read about Terraform SANtricity Provider here - SANtricity CSI uses the same...","categories": ["netapp","storage","kubernetes"],
        "tags": ["api","automation","csi","e-series","go","golang","kubernetes","netapp","nomad","santricity"],
        "url": "/2026/01/19/netapp-eseries-santricity-csi.html",
        "teaser": null
      },{
        "title": "Kubernetes CSI with NetApp E-Series SANtricity",
        "excerpt":"Introduction I wrote a post about CSI options with E-Series SANtricity systems more than three years ago. Almost everything from that post is true except SANtricity CSI is now available for experimental use. This is an update that’s going to be short, and hopefully easier to figure out and then...","categories": ["netapp","storage","kubernetes"],
        "tags": ["csi","e-series","kubernetes","netapp","santricity"],
        "url": "/2026/01/20/kubernetes-netapp-eseries-santricity-csi.html",
        "teaser": null
      },{
        "title": "NetApp E-Series Performance Analyzer v3.5.3",
        "excerpt":"Introduction New minor version of E-Series Performance Analyzer is out. This post is about the changes in v3.5.3 and some background information. What’s new and why What’s new is in the repo, but “why” is not. Since this information isn’t suitable for change log, I’ll provide it here. Prometheus interface...","categories": ["netapp","storage"],
        "tags": ["api","e-series","grafana","monitoring","netapp","prometheus","santricity","visualization"],
        "url": "/2026/01/21/eseries-performance-analyzer-v353.html",
        "teaser": null
      },{
        "title": "santricity-powershell adds single volume snapshots and clones",
        "excerpt":"Introduction Recently I released santricity-powershell and this weekend I worked on adding snapshot and clone support. What is new Notably, these are for single volumes. See this post about the difference (although you don’t really need to - most readers no doubt know how stand-alone volumes compare to consistency groups)....","categories": ["storage","eseries"],
        "tags": ["cli","eseries","module","netapp","powershell","santricity","storage"],
        "url": "/2026/01/25/eseries-santricity-ps-snapshots-clones.html",
        "teaser": null
      },{
        "title": "Glances plugin for SANtricity in DAS environments",
        "excerpt":"Glances plugins Glances is a host-, not cluster- or fleet-focused monitoring system, but many E-Series users may have just a host or two (including in Active-Passive HA clusters, so it’s really like one) configured anyway. So I figured it wouldn’t be out of place to add a simple SANtricity plugin...","categories": ["netapp","storage"],
        "tags": ["analytics","big data","e-series","netapp","s3","santricity","storagegrid"],
        "url": "/2026/01/26/santricity-glances-plugin.html",
        "teaser": null
      },{
        "title": "Using S3 bucket snapshots in StorageGRID 12",
        "excerpt":"WTF are branch buckets? Those are S3 bucket snapshots on StorageGRID 12. I wrote about them in the post called StorageGRID Branch Buckets and Read Cache . They seem useful to me, but apart from this link above no one has found this feature interesting enough to blog about it...","categories": ["netapp","storage"],
        "tags": ["analytics","branch-bucket","bucket-snapshot","e-series","netapp","s3","snapshot","storagegrid"],
        "url": "/2026/01/30/storagegrid-branch-buckets-snapshots.html",
        "teaser": null
      },{
        "title": "Overcome SSH invalid key length, SSH security annoyances",
        "excerpt":"Problem Your SSH client fails to connect and reports Bad server host key: Invalid key length. What to do? Root cause: your SSH client is not shitty enough. Weak Link SSH to rescue You can create one-off, per-host SSH client configurations, but if you need to do this every day...","categories": ["security"],
        "tags": ["invalid key length","linux","openssh","security","ssh"],
        "url": "/2026/02/14/weak-security-ssh-client.html",
        "teaser": null
      },{
        "title": "Terraform provider for SolidFire update for Feb 2026",
        "excerpt":"Introduction Last July (2025) I forked the dead Provider for ElementSW for the reasons explained in that post. Anything come out of it? Let’s see. What’s new in Feburary 2026 (and since July 2025) Last July I started working on that fork by building things from scratch. Upstream had several...","categories": ["automation","solidfire","projects"],
        "tags": ["hcl","netapp","solidfire","terraform"],
        "url": "/2026/02/15/updated-terraform-provider-solidfire.html",
        "teaser": null
      },{
        "title": "Linux, NVMe/RoCE and HA NetApp EF-Series NVMe-oF storage",
        "excerpt":"Introduction The EF-Series documentation related to NVMe/RoCE is too basic and, similarly to the old iSER-related post, this post aims help E-Series users get started with NVMe/RoCE. This post several will likely be updated several times until it’s complete. Network Two main things I’d like to mention here: DAS is...","categories": ["storage","e-series","automation"],
        "tags": ["ef600","ef-series","netapp","nvme","roce","rdma","hardware","networking"],
        "url": "/2026/02/19/linux-nvme-roce-ef-series.html",
        "teaser": null
      },{
        "title": "Connecting to 200G HICs on E-Series EF600",
        "excerpt":"Introduction The EF600 array has decent networking options, but one of them is shockingly underdocumented. It took me years to realize this, but I’d been sensing something was wrong with that documentation for years. Cabling first Before you can (mis)configure it, you need to cable it. Here’s the recommended DAS...","categories": ["storage","e-series"],
        "tags": ["ef600","netapp","nvme","iscsi","hardware","networking"],
        "url": "/2026/02/19/the-shocking-truth-about-ef600-200g-ports.html",
        "teaser": null
      },{
        "title": "IBM Block Storage CSI driver patched for NetApp E-Series",
        "excerpt":"What is IBM Block Driver CSI (patched for E-Series SANtricity) It is my patch of IBM Block Storage CSI driver v1.13.0 (IBM Block CSI driver on Github). Why? Just like NetApp Trident CSI, IBM Block Storage CSI driver is a decent CSI driver. Neither of them supports NetApp E-Series SANtricity...","categories": ["storage","e-series","kubernetes"],
        "tags": ["ef600","netapp","nvme","iscsi","csi"],
        "url": "/2026/02/26/ibm-block-storage-cis-driver-santricity-fork.html",
        "teaser": null
      },{
        "title": "Block external sites to improve loading speed of NetApp docs",
        "excerpt":"The hogs These hogs often make the site load very slowly. The two phat scripts are candidates for local caching even if you need them. The rest are candidates for your browser filters/blockers. Block ‘em I tried blocking ‘em all (both the phat scripts and the rest of the unessential...","categories": ["meta"],
        "tags": ["netapp","documentation","docs"],
        "url": "/2026/03/01/adblock-and-netapp-docs.html",
        "teaser": null
      },{
        "title": "Proxmox PVE 9.1.1 (Debian) with NetApp EF-Series NVMe/RoCE",
        "excerpt":"Introduction Today I wanted to work on something useful - such as host-side interface reporting for various SANtricity-related libraries I maintain - but instead I spent hours dealing with custom URL blocking filters and “clarifying” my take on this this NetApp KB (see this Linux NVMe/RoCE post for additional details),...","categories": ["storage","e-series","virtualization"],
        "tags": ["ef600","e-series","netapp","nvme","roce","rdma","trixie","debian","pve","proxmox","performance"],
        "url": "/2026/03/01/proxmox-pve-with-netapp-eseries.html",
        "teaser": null
      },{
        "title": "k0rdent k0s, SANtricity CSI, NetApp E-Series",
        "excerpt":"What is k0rdent and why should E-Series users care? To be honest, I didn’t know either. I did know about k0s and in fact I tried to use it in development with SolidFire CSI some six weeks ago, but I hadn’t been aware of k0rdent at the time. According to...","categories": ["storage","e-series","kubernetes","ai"],
        "tags": ["ef600","netapp","nvme","k0s","k0rdent","csi","mirantis"],
        "url": "/2026/03/02/netapp-santricity-csi-with-k0rdent-k0s.html",
        "teaser": null
      },{
        "title": "Single volume snapshot and clone with SANtricity Go client library for NetApp E-Series",
        "excerpt":"Introduction This is another post on the topic of Reautomating E-Series. Since last Demcember, I’ve created: PowerShell modules Python client Go client Not all can do everything, and some can do more than others. PowerShell is the best CLI tool overall, so I usually build for it first. This post...","categories": ["storage","e-series","backup"],
        "tags": ["netapp","santricity","go","cli","snapshots","clones"],
        "url": "/2026/03/03/netapp-eseries-snapshot-clone-go-cli.html",
        "teaser": null
      },{
        "title": "SolidFire CSI, a community CSI driver for NetApp SolidFire",
        "excerpt":"Introduction SolidFire CSI is, as far as I know, the third working CSI driver for NetApp SolidFire storage systems. Maybe you are surprised to see this claim, but it is not the second. Cinder CSI - the first “semi-official” driver that most NetApp SolidFire users have never heard about. I...","categories": ["storage","solidfire","kubernetes"],
        "tags": ["csi","kubernetes","netapp","solidfire","storage","talos linux"],
        "url": "/2026/03/06/solidfire-csi-driver.html",
        "teaser": null
      },{
        "title": "Ubuntu 26.04 LTS with SolidFire iSCSI targets",
        "excerpt":"Introduction Ubuntu 26.04 LTS is coming out within weeks, so it’s time for another “let’s check it out” post for SolidFire iSCSI targets. Prepare SolidFire and Ubuntu 26.04 I have SolidFire Demo VM 12.5 which is the last one they released. Newer ones won’t work worse, so if you have...","categories": ["storage","linux","netapp"],
        "tags": ["solidfire","ubuntu 26.04","resolute-raccoon","iscsi","ubuntu"],
        "url": "/2026/03/06/ubuntu-26-resolute-raccoon-solidfire-iscsi.html",
        "teaser": null
      },{
        "title": "Versity Gateway, SANtricity CSI, and NetApp E-Series",
        "excerpt":"Introduction During year-end shutdown in late 2025, I decided to reautomate E-Series. January was hard because I had to start from nothing, spend weeks mostly on client libraries and have not much to show in terms of obvious results. February was more interesting because I was getting closer to applications...","categories": ["storage","s3"],
        "tags": ["santricity csi","versity","kubernetes"],
        "url": "/2026/03/07/versity-s3-gateway-netapp-eseries-santricity-csi.html",
        "teaser": null
      },{
        "title": "Proxmox Backup Server 4.1 with NetApp E-Series",
        "excerpt":"Introduction Following the recent two PVE-related posts, it’s a good idea to cover Proxmox Backup Server (PBS) as well. I’ve wanted to explore Proxmox Backup Server in more detail since SolidFire times. SolidFire isn’t included here because it’s only all-flash based storage and, due to cost, performance and “global pool”...","categories": ["storage","e-series","virtualization"],
        "tags": ["e-series","backup","pbs","netapp","nl-sas","roce","rdma","zfs","pve","proxmox"],
        "url": "/2026/03/08/proxmox-backup-server-with-netapp-eseries.html",
        "teaser": null
      },{
        "title": "Proxmox PVE with NetApp E-Series-backed NFS/RDMA",
        "excerpt":"Introduction I’ve blogged about: PVE with E-Series arrays, with emphasis on NVMe/RoCE, but I also covered other protocols (iSCSI, mostly) Proxmox Backup Server backed by E-Series block with emphasis on NL-SAS disks Linked PVE clones from VM templates with NFS The first, PVE-related post, commented on CephFS as a file-based...","categories": ["storage","e-series","virtualization"],
        "tags": ["e-series","backup","pbs","netapp","nfs","roce","rdma","pve","proxmox"],
        "url": "/2026/03/11/proxmox-pve-nfs-rdma-netapp-eseries.html",
        "teaser": null
      },{
        "title": "Veeam B\u0026R 13.0, Proxmox PVE 9.1, and NetApp E-Series",
        "excerpt":"Introduction Following the post on Proxmox Backup Server, I thought to try Veeam Backup \u0026amp; Recovery, especially since I’ve never used it with Proxmox. I also wanted to check out the NVMe/RoCE, current state of pre-post backup and snapshot integration - supposedly a complex topic (judging by the lack of...","categories": ["storage","e-series","backup"],
        "tags": ["e-series","backup","veeam","netapp","nl-sas","roce","rdma","pve","proxmox"],
        "url": "/2026/03/14/veeam-proxmox-netapp-eseries.html",
        "teaser": null
      },{
        "title": "Volume Copy behavior on NetApp E-Series",
        "excerpt":"Introduction The SANtricity Volume Copy feature serves a different purpose to Linked Clones: linked clones - or “snapshot volumes”, as the documentation calls them - live off a Point-in-Time snapshot which, in turn, lives off a Base Volume Copies are simply full copies Sometimes you want linked clones (usually for...","categories": ["storage","e-series","backup"],
        "tags": ["netapp","santricity","snapshots","clones"],
        "url": "/2026/03/15/netapp-eseries-volume-copy-behavior.html",
        "teaser": null
      },{
        "title": "Application-consistent PostgreSQL snapshots and clones on NetApp E-Series",
        "excerpt":"Workflows for PostgreSQL 17 and 18 I this this on Windows Server 2025 as I happened to have it round for the evaluation of Veeam Backup and Recovery 13, Proxmox 9.1 and E-Series (previous post). As you can see, Veeam B\u0026amp;R now uses PostgreSQL 17. You could do this with...","categories": ["storage","e-series","backup"],
        "tags": ["netapp","santricity","snapshot","clone","postgres"],
        "url": "/2026/03/15/santricity-powershell-postgres-snashot-clone.html",
        "teaser": null
      },{
        "title": "SSD Flash Cache and bcache for Hybrid NetApp E-Series configurations",
        "excerpt":"Introduction Some two years ago I blogged about the SSD Flash Cache feature on NetApp E-Series (SANtricity) systems. Due to these shortages/price hikes, that topic is somewhat relevant again. I could write a “high level” post about this stuff and post it or Linkedin, or I could do something useful…...","categories": ["storage","e-series"],
        "tags": ["netapp","santricity","cache","frc","bcache","hybrid","nl-sas","ssd","nvme"],
        "url": "/2026/03/17/netapp-eseries-ssd-cache-update.html",
        "teaser": null
      },{
        "title": "Proxmox Backup client with NetApp E-Series",
        "excerpt":"Introduction There’s already a lengthy blog post on Proxmox Backup Server (PBS) with NetApp E-Series in PVE environments. Why another post? Because it’s not another post about PBS. It’s a post about using Proxmox Backup client for generic volume backup and restore. I mentioned SANtricity Cloud Connector in some older...","categories": ["storage","e-series","virtualization"],
        "tags": ["e-series","backup","pbs","netapp","pve","proxmox","santricity"],
        "url": "/2026/03/18/protect-netapp-eseries-with-proxmox-backup-client.html",
        "teaser": null
      },{
        "title": "Highlights of NetApp EF-Series EF80 and EF50",
        "excerpt":"Introduction NetApp announced two EF-Series arrays, the EF50 and EF80. The data sheet may be viewed here. These may evolve over time as EF600 and EF300 have (e.g. originally they had no hybrid media capability), so this post is about the initial version with SANtricity OS 12.00. I’m not going...","categories": ["storage","e-series"],
        "tags": ["netapp","santricity","ef-series","ef80","ef50","ef600","ef300"],
        "url": "/2026/03/21/netapp-ef-series-ef80-ef50.html",
        "teaser": null
      },{
        "title": "The shocking truth about SANtricity snapshots",
        "excerpt":"Introduction Over the years I’ve deep dived into SANtricity snapshots but only when I needed to because those aren’t fun to work with. On those occasions I wrote “how-to” type posts on individual and group snapshots. As I’ve been using the API and UI quite a lot in recent weeks,...","categories": ["storage","e-series"],
        "tags": ["netapp","santricity","schnapps-shot","snapshot","schedule","repos"],
        "url": "/2026/03/21/shocking-truth-netapp-santricity-snapshot-schedules.html",
        "teaser": null
      },{
        "title": "Proxmox Plugin for NetApp E-Series SANtricity",
        "excerpt":"Introduction When PVE 8 was a thing, I considered building a SolidFire plug-in for PVE 8. I quickly realized that didn’t make any sense. We have PVE 9 now, things surely must be better, right? Riiight? Wrong. But, let’s also show and tell. So I’ve built a minimal viable plugin...","categories": ["netapp","storage","virtualization","projects"],
        "tags": ["api","automation","e-series","go","santricity","proxmox","sanmox","plugin","powershell"],
        "url": "/2026/03/31/proxmox-plugin-netapp-eseries-santricity.html",
        "teaser": null
      },{
        "title": "What is new in E-Series Perf Analyzer v3.5.4",
        "excerpt":"Introduction E-Series Performance Analyzer was updated to v3.5.4. The change log in the repository has the details, but it’s not very descriptive and lacks detail. SSD Cache I recently wrote my second post on SSD Cache. Due to the significant flash storage price increases in recent months, some folks have...","categories": ["storage","e-series","projects","monitoring"],
        "tags": ["netapp","epa","performance","santricity","grafana"],
        "url": "/2026/04/06/epa-eseries-perf-analyzer-354.html",
        "teaser": null
      },{
        "title": "Applications and Workloads in NetApp SANtricity Web UI",
        "excerpt":"Introduction Even in SANtricity 12.0x (as versions are now referred to in TFM), you’ll see this offer to define a (presumably “suitable and optimal”) workload for your new volume. There’s a link that takes us to TFM that tells us everything we need to know about it (for SANtricity 11.9x,...","categories": ["storage","e-series","automation","ai","projects"],
        "tags": ["netapp","santricity","ef-series","workloads"],
        "url": "/2026/04/09/netapp-santricity-applications-workloads.html",
        "teaser": null
      },{
        "title": "Elasticsearch 9 ECK (Kubernetes), k0s, NetApp SANtricity CSI",
        "excerpt":"What is ECK It’s a Kubernetes Operator for Elasticsearch. You can read about it here. It performs all lifecycle management tasks for Elasticsearch on Kubernetes clusters. Deploy ECK on k0s with SANtricity CSI ECK may be deployed using Helm, which is what I chose here because the previous post on...","categories": ["storage","e-series","kubernetes","analytics"],
        "tags": ["netapp","k0s","csi","eck","elasticsearch"],
        "url": "/2026/04/13/elasticsearch-eck-kuberntees-netapp-santricity-csi.html",
        "teaser": null
      },{
        "title": "Script Editor in NetApp E-Series SANtricity 12",
        "excerpt":"I wrote about the new E-Series arrays EF80 and EF50 here, but didn’t highlight a new “feature” from release 12, Script Editor. That’s because I didn’t like it. What it Script Editor? It’s a text area in SANtricity Web UI where you can conveniently paste and use SMcli scripts. What...","categories": ["storage","e-series","automation"],
        "tags": ["netapp","santricity","eseries","powershell","cli","python","go","ansible"],
        "url": "/2026/04/14/santricity-script-editor-anti-pattern.html",
        "teaser": null
      },{
        "title": "IBM Block Storage CSI for NetApp E-Series SANtricity 1.13.1",
        "excerpt":"What is IBM Block Driver CSI with E-Series SANtricity patch IBM Block Storage CSI driver is a decent CSI driver which I (not IBM, so don’t call them about it!) patch to work with SANtricity. It has some unique features that may be interesting to NetApp E-Series owners. Check out...","categories": ["storage","e-series","kubernetes"],
        "tags": ["ef600","netapp","nvme","iscsi","fc","csi"],
        "url": "/2026/04/16/ibm-block-storage-csi-driver-santricity-1-13-1.html",
        "teaser": null
      },{
        "title": "Backup SANtricity CSI volume with Velero and Versity S3 Gateway",
        "excerpt":"Introduction There’s a bunch of E-Series CSI drivers and I think one is officially supported for backup by Velero: that’s vSphere CSI (backed by E-Series). What about some of the others? They should all work the same. This post is premature as I haven’t added snapshot support to SANtricity CSI...","categories": ["storage","e-series","kubernetes"],
        "tags": ["velero","netapp","csi","versity","s3","backup"],
        "url": "/2026/04/18/velero-csi-backup-santricity-ibm-block-csi.html",
        "teaser": null
      },{
        "title": "SANtricity Client (Python) update",
        "excerpt":"Reautomation continues. Diehard SMcli fans may be unfazed, but our engaged community of enthusiasts keeps making progress across languages. SANtricity Client (written in Python) is one of them. Recent progress is related to two areas: Snapshots, where SANtricity Client fell behind PowerShell and Go client libraries Interfaces, where it has...","categories": ["storage","e-series","automation"],
        "tags": ["netapp","python","projects"],
        "url": "/2026/04/21/santricity-client-update.html",
        "teaser": null
      },{
        "title": "Splunk Operator for Kubernetes with NetApp E-Series",
        "excerpt":"Splunk Operator for Kubernetes (SOK) with NetApp E-Series I haven’t used Splunk since this post in late 2023. That post was more about sizing and performance testing, but even that was too much since no one has ever asked me anything about it. Still, back then, E-Series didn’t have any...","categories": ["e-series","storage","analytics","kubernetes"],
        "tags": ["netapp","splunk","csi","santricity"],
        "url": "/2026/04/21/splunk-kubernetes-operator-netapp-eseries-santricity.html",
        "teaser": null
      },{
        "title": "Single volume snapshots on IBM Block CSI with SANtricity patch",
        "excerpt":"As explained in the post on SANtricity Client (Python), it was (and still is) work-in-progress, but now it also kind-of works. What does that mean? It means single volume CSI snapshots can be created (and deleted). How to do it? As usual, it’s simple and there’s nothing SANtricity-specific to learn....","categories": ["storage","e-series","kubernetes"],
        "tags": ["netapp","csi","projects"],
        "url": "/2026/04/22/single-volume-snapshot-ibm-block-csi-santricity.html",
        "teaser": null
      },{
        "title": "EPA 4 development update",
        "excerpt":"Introduction E-Series Performance Analyzer (EPA) was originally created by NetApp, which stopped maintaining the project more than four years ago. There was no signficant community activity around it, so I forked the project and have been maintaining it by myself for over three years now. Although EPA has always been...","categories": ["storage","e-series","monitoring"],
        "tags": ["netapp","epa","projects","santricity"],
        "url": "/2026/04/23/epa_400_beta.html",
        "teaser": null
      },{
        "title": "Forward E-Series SANtricity logs to Victoria Logs syslog receiver",
        "excerpt":"Introduction EPA 4.0.0 beta 1 has been posted to Github earlier today, and related to the removal of MEL (mentioned in that post) here’s another recommended solution for log forwarding and monitoring (the other one being Elasticsearch): Victoria Logs. E-Series can forward system logs to a syslog destinations compatible with...","categories": ["storage","e-series","monitoring"],
        "tags": ["netapp","santricity","logs","epa","syslog","victoria-logs"],
        "url": "/2026/04/26/santricity-syslog-forward-victoria-metrics-logs.html",
        "teaser": null
      },{
        "title": "Ubuntu 26.04 LTS NVMe/RoCE with NetApp E-Series SANtricity",
        "excerpt":"Introduction Ubuntu’s 26.04 LTS has been released. I evaluated a beta version with SolidFire (using iSCSI, of course) some weeks ago, and did not see any issues. Similarly, Resurfacing Regression works fine with E-Series 11.95 using NVMe/RoCE. I used NVMe/RoCE without any 3rd party packages this time. Why is that...","categories": ["storage","linux","netapp"],
        "tags": ["santricity","ubuntu 26.04","resolute-raccoon","nvme","ubuntu","vdo"],
        "url": "/2026/04/28/ubuntu-26-resolute-raccoon-eseries-nvme-roce.html",
        "teaser": null
      },{
        "title": "Single node Qdrant vector database, Kubernetes and NetApp E-Series CSI",
        "excerpt":"Part 1: Single-Node Qdrant on Kubernetes with NetApp E-Series (this post) Part 2: Multi-Node Qdrant on Kubernetes with NetApp E-Series (including Backup/Restore to/from S3) Introduction It appears my IBM Block CSI patched for SANtricity can now do both FSB and CSI backups. Still, I did a very simple test for...","categories": ["storage","e-series","ai","kubernetes"],
        "tags": ["vector-database","embeddings","velero","netapp","csi","qdrant"],
        "url": "/2026/04/30/singleton-qdrant-vector-db-netapp-eseries-santricity-csi.html",
        "teaser": null
      },{
        "title": "Velero CSI backup with SANtricity Snapshots and read-only Linked Clones",
        "excerpt":"Introduction Continuing from previous post on this topic, Backup SANtricity CSI volume with Velero and Versity S3 Gateway, today we’ll look at a better different way to backup E-Series-backed PVCs. IBM Block CSI, for which I have a SANtricity patch, last week released a minor update in v1.13.1 and then,...","categories": ["storage","e-series","kubernetes","projects"],
        "tags": ["velero","netapp","csi","data-mover","s3","backup","versity","oadp"],
        "url": "/2026/04/30/velero-csi-data-mover-backup-santricity-kubernetes.html",
        "teaser": null
      },{
        "title": "Cloud-Native Postgres with NetApp SANtricity and SolidFire CSI",
        "excerpt":"PART ONE: CloudNativePG with CSI snapshots (this post) PART TWO: CloudNativePG backup with Barman plugin PART THREE: CloudNativePG performance test EF-Series (NVMe/RoCE) Introduction The number of things known-to-work with IBM Block CSI patched for SANtricity is increasing: so far “first pass” CSI tests have been completed for Versity S3 Gateway,...","categories": ["storage","e-series","solidfire","kubernetes"],
        "tags": ["cloudnativepg","postgresql","database","netapp","ibm","csi"],
        "url": "/2026/05/01/cloud-native-postgres-kuberntes-netapp-eseries-csi.html",
        "teaser": null
      },{
        "title": "Proxmox Backup Server 4.2, Versity S3 Gateway and NetApp E-Series",
        "excerpt":"Introduction I have a long post on Proxmox Backup Server 4.1 here. This one is about PBS 4.2, focuses on just S3-backed datastores and will be short. In Proxmox Backup Server (PBS) 4.2, S3 support graduated from a technology preview to a supported feature. S3 users with many hundreds of...","categories": ["storage","e-series","virtualization"],
        "tags": ["e-series","backup","pbs","netapp","s3","proxmox","pbs","versity"],
        "url": "/2026/05/10/proxmox-backup-server-versity-s3-netapp-eseries.html",
        "teaser": null
      },{
        "title": "Storage monitoring in Proxmox PVE and NetApp E-Series environments",
        "excerpt":"Introduction E-Series (SANtricity) systems are commonly referred to as block storage. Which they are, except there’s nothing that prevents you from deploying Linux NFS servers, S3 and other storage services backed by SANtricity block storage. I blogged about that here, so I won’t repeat the same points. Deploying does require...","categories": ["storage","e-series","virtualization","monitoring"],
        "tags": ["e-series","netapp","proxmox","epa"],
        "url": "/2026/05/11/proxmox-netapp-eseries-santricity-storage-monitoring.html",
        "teaser": null
      },{
        "title": "Ubuntu MicroK8s with SANtricity CSI and NetApp E-Series",
        "excerpt":"Introduction This week I’ve done some work on my second E-Series CSI project, SANtricity CSI. In addition to small general fixes and documentation improvements, I’ve tested it with Ubuntu’s MicroK8s which is relatively noteworthy (at least in my personal opinion). I’d never used MicroK8s with CSI because MicroK8s is so...","categories": ["storage","e-series","kubernetes"],
        "tags": ["netapp","csi","microk8s"],
        "url": "/2026/05/12/microk8s-kubernetes-netapp-eseries-santricity-csi.html",
        "teaser": null
      },{
        "title": "Kasten 8, SANtricity CSI 1 and NetApp E-Series",
        "excerpt":"Introduction Just like with IBM Block CSI with SANtricity patch, the first “warm-up” backup test for SANtricity CSI would be a simple filesystem backup test that doesn’t require snapshots and clones. Since I have SANtricity CSI deployed on MicroK8s, I thought to try Kasten right away. I started blogging about...","categories": ["storage","e-series","kubernetes"],
        "tags": ["netapp","csi","microk8s","kasten","veeam","ibm-block-csi"],
        "url": "/2026/05/12/veeam-kasten-santricity-csi-netapp-eseries.html",
        "teaser": null
      },{
        "title": "Volume Copy in santricity-client (Python)",
        "excerpt":"SANtricity Client (Python) has added volume copy commands. I wrote about the need for it in the CSI post yesterday. First, how does “Copy Volume” work in the first place? From TFM: The create volumeCopy command creates a volume copy and starts the volume copy operation. This command is valid...","categories": ["storage","e-series","automation"],
        "tags": ["python","santricity-client"],
        "url": "/2026/05/16/santricity-client-copy-volume.html",
        "teaser": null
      },{
        "title": "CouplaReleases",
        "excerpt":"Introduction I had a fun weekend. SolidFire CSI v1.0.0 SolidFire CSI came out in March (as Beta 2 at the time) - but I’d been working a lot on E-Series projects and haven’t had time to finish it. Until today. Today, it occurred to me that I’ve barely made any...","categories": ["storage","kubernetes","solidfire","automation","projects"],
        "tags": ["e-series","csi","santricity"],
        "url": "/2026/05/17/couple-o-releases.html",
        "teaser": null
      },{
        "title": "Apache Ozone S3 with NetApp E-Series, SANtricity CSI",
        "excerpt":"Back in 2022 I kicked tires on Apache Ozone v1 with NetApp E-Series (blog post). Since we now have all these E-Series CSI drivers to play with, I picked one - accidentally IBM Block CSI with SANtricity patch (Ozone couldn’t start on MicroK8s where I had SANtricity CSI installed) -...","categories": ["storage","kubernetes","e-series","analytics","projects"],
        "tags": ["csi","santricity","ozone"],
        "url": "/2026/05/19/apache-ozone-netapp-santricity-csi.html",
        "teaser": null
      },{
        "title": "SANmox updates for Proxmox-NetApp E-Series",
        "excerpt":"Introduction A summary of how it was with the initial release of SANmox and SANtricity Plug-in for PVE: Text user interfaces (TUIs) are much better than Proxmox storage plug-ins Separately, a minimal santricity_lvm plugin was created as a stub for future development in the case Proxmox storage plug-ins start making...","categories": ["storage","e-series","virtualization","projects"],
        "tags": ["sanmox","santricity","proxmox"],
        "url": "/2026/05/21/sanmox-updates.html",
        "teaser": null
      },{
        "title": "Rook Ceph on NetApp E-Series",
        "excerpt":"Introduction In Part 1 (Ceph on E-Series), I went over the details (architecture, features and benefits) of an old NetApp Technical Report on Ceph with E-Series. Everything that made sense years ago still applies today. We mentioned several ways to make Ceph with E-Series work: bare metal, MicroCeph, Rook, Proxmox...","categories": ["storage","e-series","projects","kubernetes"],
        "tags": ["ceph","rook","proxmox","nfs"],
        "url": "/2026/05/22/ceph-kubernetes-eseries.html",
        "teaser": null
      },{
        "title": "Multi-node Qdrant on Kubernetes with NetApp E-Series",
        "excerpt":"Part 1: Single-Node Qdrant on Kubernetes with NetApp E-Series Part 2: Multi-Node Qdrant on Kubernetes with NetApp E-Series (focus on Backup/Restore) (this post) Introduction In the first Qdrant-related post we saw how to deploy single-node Qdrant vector database on Kubernetes backed by NetApp E-Series. Nothing was different from how it’d...","categories": ["storage","e-series","ai","kubernetes"],
        "tags": ["vector-database","embeddings","velero","netapp","csi","qdrant"],
        "url": "/2026/05/26/multi-node-qdrant-vector-db-netapp-eseries-santricity-csi.html",
        "teaser": null
      },{
        "title": "Firemox (Proxmox-SolidFire TUI) updates",
        "excerpt":"Introduction Today I updated Firemox, my TUI for PVE with SolidFire. Firemox is developed and tested with: Proxmox 9.1.1 SolidFire 12.5 PowerShell 7.6.2 on Linux Allow Snapshots as Volume-Chain: on by default That’s new in PVE 9 and while it could be manually enabled after LVM creation, it’s nicer to...","categories": ["storage","solidfire","virtualization","projects"],
        "tags": ["netapp","proxmox","pve","firemox"],
        "url": "/2026/05/27/firemox-update-proxmox-tui-solidfire.html",
        "teaser": null
      },{
        "title": "MS SQL Server on Kubernetes with NetApp E-Series",
        "excerpt":"Introduction Only six months ago, if you wanted to automate SQL Server with E-Series maybe AI wouldn’t have made much difference, because there was literally nothing to work with. Since early 2026, that’s become easy on bare metal servers and VMs. After the CSI drivers came out, it’s not just...","categories": ["storage","e-series","kubernetes","projects"],
        "tags": ["netapp","csi","sql","database"],
        "url": "/2026/05/29/microsoft-sql-server-kubernetes-netapp-eseries.html",
        "teaser": null
      },{
        "title": "Cloud-Native Postgres Performance with NetApp SANtricity NVMe/RoCE",
        "excerpt":"PART ONE: CloudNativePG with CSI snapshots PART TWO: CloudNativePG backup with Barman plugin PART THREE: CloudNativePG performance test with EF-Series (NVMe/ROCE) (this post) Introduction In the first post, I didn’t have time to evaluate the performance of CPNG with SANtricty. I still don’t, but at least I’ve done a worst-case...","categories": ["storage","e-series","kubernetes"],
        "tags": ["cloudnativepg","postgresql","database","netapp","performance","ibm","csi"],
        "url": "/2026/06/01/cloud-native-postgres-kuberntes-netapp-eseries-perf.html",
        "teaser": null
      },{
        "title": "State export script for SolidFire CSI and SolidFire",
        "excerpt":"SolidFire CSI v1 came out recently, so I’m slowly updating overdue recipes related to SolidFire in Kubernetes environments. Today’s updates: Add a script that dumps SolidFire CSI and SolidFire state into a JSON file. Find it in the Kubefire repo Add a script that uses state file to create Kustomize...","categories": ["storage","solidfire","kubernetes","project"],
        "tags": ["csi","solidfire-csi","gitops"],
        "url": "/2026/06/02/solidfire-csi-state-export-script.html",
        "teaser": null
      },{
        "title": "Cloud-Native Postgres Backup (Barman) with Kubernetes and NetApp SANtricity",
        "excerpt":"PART ONE: CloudNativePG with CSI snapshots PART TWO: CloudNativePG backup with Barman plugin (this post) PART THREE: CloudNativePG performance test with EF-Series (NVMe/ROCE) Introduction Parts one and three were done before part two, but I’m about to complete this initial set of three posts on Kubernetes-based PostgreSQL with NetApp E-Series,...","categories": ["storage","e-series","kubernetes"],
        "tags": ["cloudnativepg","postgresql","database","netapp","backup","csi"],
        "url": "/2026/06/03/cloud-native-postgres-kubernetes-netapp-eseries-backup-restore.html",
        "teaser": null
      },{
        "title": "Smart GDS-enabled shared storage with Above-and-BeeOND and NetApp E-Series",
        "excerpt":"Introduction I’ve written about BeeOND (see this post for an example) and it’s clearly the best approach available to E-Series users looking to improve caching performance, cost and effectiveness. If you’re thinking about storing KV cache on E-Series, BeeOND lets you provision one in seconds. Since these are ephemeral filesystems,...","categories": ["storage","e-series","ai"],
        "tags": ["csi","beegfs","beeond","kv-cache"],
        "url": "/2026/06/05/above-and-beeond-beeond.html",
        "teaser": null
      },{
        "title": "COSI and sg-cosi",
        "excerpt":"Introduction NetApp doesn’t have any COSI drivers, so work-wise COSI isn’t a topic for me. Of course, I am aware of it, keep an eye on it and sometimes ask others (builders and users of object storage) what they think about COSI v1alpha1. Most of those who tried it tell...","categories": ["storage","s3","kubernetes"],
        "tags": ["csi","cosi","s3","minio","storagegrid","versitygw"],
        "url": "/2026/06/07/cosi-v1alpha1-is-garbage.html",
        "teaser": null
      },{
        "title": "StorageGRID bucket snapshots with `sg-cosi`",
        "excerpt":"Introduction The previous post explored the disaster that COSI v1alpha1 specification and implementation have been, and introduced the first use case for which it’s marginally useful - “vending machine for S3 access credentials”. This post is about the second use case, the same use case I find useful for native...","categories": ["netapp","storage","kubernetes"],
        "tags": ["analytics","snapshot","storagegrid","cosi","bucket-branch"],
        "url": "/2026/06/13/storagegrid-sg-cosi-branch-snapshots.html",
        "teaser": null
      },{
        "title": "Does OpenSharing have anything for NetApp E-Series?",
        "excerpt":"PART ONE: Does OpenSharing have anything for NetApp E-Series? PART TWO: IoT ingress, OpenSharing, Versity S3 Gateway and NetApp E-Series PART THREE: NetApp volume content sharing with OpenSharing and Versity S3 Gateway PART FOUR: OpenSharing server for NetApp StorageGRID and E-Series with Versity S3 Gateway PART FIVE: OpenSharing Server with...","categories": ["netapp","storage","analytics"],
        "tags": ["analytics","e-series","iceberg","delta","opensharing","delta-lake"],
        "url": "/2026/06/14/netapp-eseries-opensharing-deltasharing.html",
        "teaser": null
      },{
        "title": "Iceberg table compaction with E-Series",
        "excerpt":"Introduction This post is a short follow-up on the previous post, on OpenSharing with E-Series, which reaches the following conclusion: One of the things I mentioned in that post is that a solution stack with Versity S3 Gateway sharing E-Series tables or filesystems has some less obvious advantages due to...","categories": ["netapp","storage","analytics"],
        "tags": ["analytics","e-series","iceberg","delta-lake","compaction","opensharing"],
        "url": "/2026/06/15/netapp-eseries-iceberg-table-compaction.html",
        "teaser": null
      },{
        "title": "IoT ingress, OpenSharing, Versity S3 Gateway and NetApp E-Series",
        "excerpt":"PART ONE: Does OpenSharing have anything for NetApp E-Series? PART TWO: IoT ingress, OpenSharing, Versity S3 Gateway and NetApp E-Series PART THREE: NetApp volume content sharing with OpenSharing and Versity S3 Gateway PART FOUR: OpenSharing server for NetApp StorageGRID and E-Series with Versity S3 Gateway PART FIVE: OpenSharing Server with...","categories": ["netapp","storage","analytics"],
        "tags": ["analytics","e-series","iceberg","delta-lake","compaction","opensharing","iot","versity"],
        "url": "/2026/06/16/netapp-eseries-iot-compaction-opensharing.html",
        "teaser": null
      },{
        "title": "NetApp volume content sharing with OpenSharing and Versity S3 Gateway",
        "excerpt":"PART ONE: Does OpenSharing have anything for NetApp E-Series? PART TWO: IoT ingress, OpenSharing, Versity S3 Gateway and NetApp E-Series PART THREE: NetApp volume content sharing with OpenSharing and Versity S3 Gateway PART FOUR: OpenSharing server for NetApp StorageGRID and E-Series with Versity S3 Gateway PART FIVE: OpenSharing Server with...","categories": ["netapp","storage","analytics"],
        "tags": ["analytics","e-series","opensharing","volumes","versity","file-sharing"],
        "url": "/2026/06/17/opensharing-files-versity-s3-gateway-netapp-eseries.html",
        "teaser": null
      },{
        "title": "Lakekeeper Iceberg REST Catalog with NetApp E-Series",
        "excerpt":"Lakekeeper Iceberg REST Catalog with NetApp E-Series (this post) Lakekeeper with NetApp StorageGRID Introduction What’s Lakekeeper? A secure, fast, and user-friendly Apache Iceberg REST Catalog built with Rust and available under the Apache License. How is that related to NetApp E-Series? Lakekeeper needs to persist data somewhere. This post will...","categories": ["netapp","storage","analytics"],
        "tags": ["analytics","e-series","iceberg","lakekeeper"],
        "url": "/2026/06/20/lakekeeper-iceberg-rest-catalog-netapp-eseries.html",
        "teaser": null
      },{
        "title": "SANtricity CSI adds Block Mode support",
        "excerpt":"SANtricity CSI v1.1.0 As the title says, SANtricity CSI now works with Block Mode PVCs. It joins IBM Block Driver CSI with SANtricity patches which has enabled this feature (for SANtricity) weeks ago. SANtricity CSI still can’t do snapshots (which IBM Block CSI driver with SANtricity patches can), but Block...","categories": ["storage","kubernetes","project","e-series"],
        "tags": ["csi","santricity-csi"],
        "url": "/2026/06/20/santricity-go-csi-block-mode-support.html",
        "teaser": null
      },{
        "title": "NATS server with NetApp E-Series",
        "excerpt":"Introduction Yesterday’s post about Lakekeeper mentioned event store as one of key interfaces. NATS and Kafka were mentioned as supported options. I blogged about storage layout, capacity and performance sizing for Kafka from an E-Series perspective. This post will be similar, but about NATS and with less focus on storage...","categories": ["netapp","storage","analytics"],
        "tags": ["analytics","e-series","message","nats","jetstream"],
        "url": "/2026/06/21/nats-server-on-netapp-eseries.html",
        "teaser": null
      },{
        "title": "Single-volume sequential GET test with Versity S3 on EF600",
        "excerpt":"Introduction As we look into some interesting analytics use cases, it’s time to take another look at sequential performance of the Versity S3 Gateway. Some use recent use cases involve OpenSharing, for which we need to run some sanity tests to see what to expect from a single node Versity...","categories": ["storage","s3"],
        "tags": ["versity","s3","versitygw"],
        "url": "/2026/06/25/versity-sequential-s3-get-test.html",
        "teaser": null
      },{
        "title": "Kompromise - control plane for S3 data pipelines with NetApp StorageGRID/E-Series and Versity S3 Gateway",
        "excerpt":"Introduction It’s been almost a year since S3 GO NATS! demonstrated a rigid, centrally-administered pipeline for near real-time generation of vector embeddings for StorageGRID. For at least nine months I’ve been thinking about improving on that approach, but a lot had be done for E-Series which had literally nothing as...","categories": ["storage","s3","ai","analytics","projects"],
        "tags": ["events","s3","storagegrid","csi","ais","nvidia","pipeline","nats"],
        "url": "/2026/06/27/kompromise-pipeline-netapp-storagegrid-eseries-vgw.html",
        "teaser": null
      },{
        "title": "Eke - CLI utility for smarter data management with BeeGFS on NetApp E-Series",
        "excerpt":"Introduction BeeGFS has several good data management features. NetApp has had the BeeGFS solution with E-Series for over half a decade now, so current users have at least the following available: Since BeeGFS v7 - Storage Pools. I think even the earliest BeeGFS shipped had the storage pools feature because...","categories": ["storage","analytics","eseries","netapp"],
        "tags": ["beegfs","s3","storagegrid","pipeline"],
        "url": "/2026/07/05/eke-smarter-workflows-for-beegfs-netapp-eseries.html",
        "teaser": null
      },{
        "title": "ObjectiveFS with NetApp StorageGRID and E-Series",
        "excerpt":"Introduction As I continue exploratory work with NetApp StorageGRID and E-Series while I have that VM-based StorageGRID cluster running, one of the existing solutions that few know about is ObjectiveFS. Years ago, my colleague Phil created a nice blog post about getting started with ObjectiveFS. The post was on netapp.io,...","categories": ["storage","s3","ai","analytics"],
        "tags": ["objectivefs","s3","storagegrid","fuse","ai"],
        "url": "/2026/07/08/objectivefs-storagegrid-eseries.html",
        "teaser": null
      },{
        "title": "Monitor and prune object versions on NetApp StorageGRID S3",
        "excerpt":"Introduction Delete old object versions on NetApp StorageGRID talks about ILM-based deletion of old object versions (“non-current” versions, as they call them). But, while we may want to keep certain versions up to the time limit set in ILM, may may not want a whole bunch of them. In other...","categories": ["storage","s3","ai","analytics","automation"],
        "tags": ["s3","storagegrid","versioning"],
        "url": "/2026/07/13/storagegrid-version-monitoring-pruning.html",
        "teaser": null
      },{
        "title": "Linked clones from VM Templates with Proxmox 9 and NetApp E-Series",
        "excerpt":"Introduction Compared to the usual “mega-posts”, this one is initially going to be brief. Proxmox VM Templates and Clones work only with datastores such as local, NFS, ZFS. How does it actually work? What does that mean for E-Series? The how for VM templates on E-Series Well, simply deploy a...","categories": ["virtualization","automation"],
        "tags": ["proxmox","pve","nfs","template","provisioning","linked-clone"],
        "url": "/2026/07/17/proxmox-pve-vm-templates-eseries-nfs.html",
        "teaser": null
      },{
        "title": "What's new in BeeGFS 8.4",
        "excerpt":"BeeGFS version 8.4 BeeGFS 8.4 came out in recent days. Release highlight from ThinkParq: BeeGFS 8.4 introduces the ability to automatically sync file changes and restore stubbed files in BeeGFS using Remote Storage Targets, experimental support for NFSv4-style ACLs and experimental (opt-in) long-term client-side metadata caching. There’s support for Linux...","categories": ["hpc","e-series","s3"],
        "tags": ["beegfs","thinkparq","beeond","ssot","storagegrid"],
        "url": "/2026/07/18/beegfs-84.html",
        "teaser": null
      },{
        "title": "OpenSharing server for NetApp StorageGRID and E-Series with Versity S3 Gateway",
        "excerpt":"PART ONE: Does OpenSharing have anything for NetApp E-Series? PART TWO: IoT ingress, OpenSharing, Versity S3 Gateway and NetApp E-Series PART THREE: NetApp volume content sharing with OpenSharing and Versity S3 Gateway PART FOUR: OpenSharing demo server for NetApp StorageGRID and E-Series with Versity S3 Gateway PART FIVE: OpenSharing Server...","categories": ["netapp","storage","analytics","projects"],
        "tags": ["analytics","e-series","opensharing","storagegrid","volumes","tables","versity","file-sharing"],
        "url": "/2026/07/22/opensharing-volumes-tables-versity-vgw-netapp-storagegrid.html",
        "teaser": null
      },{
        "title": "What's new in NetApp StorageGRID 12.1 and `sg-cosi` 0.5.4",
        "excerpt":"StorageGRID 12.1 NetApp StorageGRID 12.1 was announced last month, but the packages were made available for download just two days ago. Yesterday I upgraded my StorageGRID cluster and used some of the new features. I won’t comment on all of them and if you just want to see what’s new,...","categories": ["netapp","storage","kubernetes","s3"],
        "tags": ["analytics","snapshot","storagegrid","cosi","projects","bucket-branch"],
        "url": "/2026/07/25/storagegrid-12_1-sg-cosi-0_5_4.html",
        "teaser": null
      },{
        "title": "Tier WEKA NeuralMesh to NetApp StorageGRID S3",
        "excerpt":"Introduction Just in case anyone wondered: yes, you can use WEKA NeuralMesh with NetApp StorageGRID. To be exact, “to use with” means this: As WEKA explains: Users seeking to balance performance and cost must consider a tiered data management system, with the assurance that the WEKA system features control the...","categories": ["storage","ai","s3"],
        "tags": ["tiering","storagegrid","weka"],
        "url": "/2026/07/25/weka-io-tier-cold-to-netapp-storagegrid.html",
        "teaser": null
      },{
        "title": "What's new in Kasten K10 9.0",
        "excerpt":"What’s new in Kasten 9.0 You may see full release notes for version 9 right here. What’s interesting to me is the following parts. VBR Metadata Support: New policies support the export of both Kubernetes application metadata and volume snapshot data to supported Veeam Backup \u0026amp; Replication repositories At the...","categories": ["kubernetes","storage","s3"],
        "tags": ["veeam","kasten","backup"],
        "url": "/2026/07/29/kasten-k10-90.html",
        "teaser": null
      },{
        "title": "Backup and restore modern Kubernetes applications without CSI snapshots",
        "excerpt":"Introduction After writing the previous post on Kasten 9.0, I was puzzled that backup workflows without CSI snapshots are still neglected and not made easier even as they improved pre-backup hooks. I thought the expanded Blueprint Hooks were meant to ease backup without CSI snapshots, but that was wrong. “Logical”...","categories": ["kubernetes","storage","s3"],
        "tags": ["veeam","kasten","backup","restore","csi","snapshots","elasticsearch"],
        "url": "/2026/07/30/backup-restore-modern-k8s-apps-without-csi-snapshots.html",
        "teaser": null
      },{
        "title": "Object stores solved problems with data sharing in hybrid cloud years ago",
        "excerpt":"Introduction For over a decade now, I’ve been hearing about “challenges” of data sharing in hybrid cloud environments. Yes, it used to be difficult ten years ago, but that’s no longer the case. Why are we still hearing about that? That problem has been solved for the most part. In...","categories": ["storage","analytics","ai","netapp"],
        "tags": ["onelake","storagegrid","s3","lakebase","sharing","opensharing","deltasharing","shortcut"],
        "url": "/2026/08/02/data-sharing-problem-myth-onelake-storagegrid.html",
        "teaser": null
      },{
        "title": "Eke v0.2 and NetApp StorageGRID as BeeGFS Remote Storage Target",
        "excerpt":"Eke v0.2 Recently BeeGFS 8.4.0 came out and made incompatible changes to its Hive Index barely a week after I built Eke. I’m not sure if I’ll update Eke again if they continue breaking stuff in minor updates, but let’s assume this was an isolated incident in which ThinkParQ ruined...","categories": ["storage","analytics","eseries","netapp"],
        "tags": ["beegfs","s3","storagegrid","pipeline"],
        "url": "/2026/08/02/eke-update.html",
        "teaser": null
      },{
        "title": "Containerized AutoMQ with NetApp StorageGRID",
        "excerpt":"What’s AutoMQ It’s a Kafka clone and one of its “diskless” variants at that. It’s not entirely diskless, of course. Like most “diskless” data services it needs a small disk for log and cache. The rest is in S3 buckets. How does it work with StorageGRID It needs two buckets,...","categories": ["storage","s3","netapp"],
        "tags": ["messaging","kafka","automq","storagegrid"],
        "url": "/2026/08/05/automq-with-storagegrid.html",
        "teaser": null
      },{
        "title": "Kafka 4 with NetApp E-Series",
        "excerpt":"Introduction I already blogged about storage layout, capacity and performance sizing for Kafka from an E-Series perspective, and there haven’t been many fundamental changes in Kafka as far as storage is concerned. There are proprietary implementations of “diskless” Kafka (see post on AutoMQ, which isn’t just a new storage engine,...","categories": ["netapp","storage","analytics"],
        "tags": ["analytics","e-series","message","nats","kafka"],
        "url": "/2026/08/05/kafka-on-netapp-eseries.html",
        "teaser": null
      },{
        "title": "Achieving Full Stripe Width Acceleration (FSWA) on SANtricity",
        "excerpt":"Introduction FSWA writes an entire stripe to storage, avoiding RAID 6 stripe re-write penalty. If your workload is FSWA-ish enough, you can get more out of E-Series write performance-wise. On SANtricity, FSWA seems to be available on RAID 6 volume groups (not RAID 5, but I haven’t tried to make...","categories": ["storage","eseries","netapp","monitoring"],
        "tags": ["fswa","performance","nvme"],
        "url": "/2026/08/07/santricity-fswa.html",
        "teaser": null
      },{
        "title": "Directly access BeeGFS RST data on NetApp StorageGRID",
        "excerpt":"Introduction You know there are NAS or filesystem gateways that can transparently tier to back-end S3, right? When you want to read a file that’s fully or partially parked on S3, you still do the same thing as always - read it over NFS or SMB or from filesystem (like...","categories": ["storage","storagegrid","netapp"],
        "tags": ["beegfs","s3","rst","tiering","opensharing","hybrid-cloud"],
        "url": "/2026/08/07/simple-access-to-beegfs-rst-data.html",
        "teaser": null
      },{
        "title": "S3/RDMA with Versity S3 Gateway and NetApp E-Series",
        "excerpt":"Introduction I’ve written a number of posts about the Versity S3 Gateway with NetApp E-Series. I think it’s a great combination. Earlier this week Versity committed S3/RDMA code to the Versity S3 Gateway repository. Is that useful? Can we use it with E-Series? How? Let’s take a crack at these...","categories": ["storage","eseries","netapp","s3"],
        "tags": ["versity","s3","rdma","vgw"],
        "url": "/2026/08/08/versity-s3-rdma-with-netapp-eseries.html",
        "teaser": null
      },{
        "title": "OpenSharing Server with S3/RDMA-based Versity S3 Gateway",
        "excerpt":"PART ONE: Does OpenSharing have anything for NetApp E-Series? PART TWO: IoT ingress, OpenSharing, Versity S3 Gateway and NetApp E-Series PART THREE: NetApp volume content sharing with OpenSharing and Versity S3 Gateway PART FOUR: OpenSharing demo server for NetApp StorageGRID and E-Series with Versity S3 Gateway PART FIVE: OpenSharing Server...","categories": ["storage","eseries","netapp","s3"],
        "tags": ["versity","s3","rdma","vgw","opensharing"],
        "url": "/2026/08/10/opensharing-with-versity-s3-rdma-and-netapp-eseries.html",
        "teaser": null
      },{
        "title": "Auditing StorageGRID Cloud Storage Pools with SGAC",
        "excerpt":"Introduction StorageGRID Audit-log Converter aka SGAC is one of the more frequently downloaded utilities I maintain on Github. I don’t recommend it for version 12, but people still download it. I suppose there are still some use cases for it: People who can’t or won’t do the right thing and...","categories": ["projects","storage","netapp","storagegrid","s3"],
        "tags": ["audit","log","sgac","compliance","replication"],
        "url": "/2026/08/16/sgac-storagegrid-audit-cloud-storage-pools.html",
        "teaser": null
      },{
        "title": "Single-volume sequential PUT test with Versity S3 on BeeGFS",
        "excerpt":"Introduction Two months ago I did a “sequential” GET test with Versity S3 Gateway on EF600. That post is here. I had better control over hardware, but not much of it, so the test was single-client-single-server-single-volume. This time I had a chance to run a similar PUT test in another...","categories": ["storage","s3"],
        "tags": ["versity","s3","versitygw","beegfs","nixl","gds"],
        "url": "/2026/08/17/versity-sequential-s3-put-test.html",
        "teaser": null
      },{
        "title": "Datalake-ish RAG with (only) NetApp StorageGRID S3",
        "excerpt":"Part I (this post) - Datalake-ish RAG with (only) NetApp StorageGRID S3 Part II - Local agentic RAG with (only) NetApp StorageGRID S3 Introduction This is going to be yet another post written from an S3-centric perspective. In the recent hybrid cloud post I claimed hybrid cloud is a solved...","categories": ["storage","netapp","storagegrid","s3","ai","analytics"],
        "tags": ["rag","datalake","inferencing"],
        "url": "/2026/08/19/datalake-rag-netapp-storagegrid.html",
        "teaser": null
      },{
        "title": "LakeFS for data lake AI/ML management and compliance",
        "excerpt":"Introduction Last week, Datalake-ish RAG with (only) NetApp StorageGRID S3 showed how we can perform RAG and run chat without persistent file and block services. While that was a basic demo that was focused on storage-related aspects of that stack, this post is meant to show how you can use...","categories": ["storage","netapp","storagegrid","s3","ai","analytics"],
        "tags": ["rag","datalake","inferencing","lakefs"],
        "url": "/2026/08/24/storagegrid-lakefs.html",
        "teaser": null
      },{
        "title": "AWS S3 Files, checkpointing with nvCOMP",
        "excerpt":"nvCOMP Cut Checkpoint Costs with About 30 Lines of Python and NVIDIA nvCOMP shows savings that can be obtained by compressing synchronous checkpoints with CUDA. I blogged about checkpointing some time ago and even then asynchronous was possible (early, but possible). Now NVIDIA says async checkpointing is still not easy...","categories": ["storage","netapp","storagegrid","s3","ai","analytics"],
        "tags": ["s3-files","cucomp","checkpointing","agentic","beegfs","hybrid-cloud"],
        "url": "/2026/08/26/s3-files-sg-nvcomp-checkpoints.html",
        "teaser": null
      },{
        "title": "Starfish Storage for better StorageGRID and BeeGFS manageability",
        "excerpt":"Introduction In the case you haven’t heard of Starfish Storage, they’re a software vendor whose flagship product - if I may call it that - is Starfish Storage Unstructured Data Catalog (UDC). UDC thing catalogues your unstructured data. Think of the UDC as a living map of your entire data...","categories": ["netapp","storage","analytics"],
        "tags": ["starfish","e-series","beegfs","storagegrid","s3","nfs","hpc"],
        "url": "/2026/08/27/starfish-software-beegfs.html",
        "teaser": null
      },{
        "title": "Local agentic RAG with (only) NetApp StorageGRID S3",
        "excerpt":"Part I - Datalake-ish RAG with (only) NetApp StorageGRID S3 Part II (this post) - Local agentic RAG with (only) NetApp StorageGRID S3 Introduction This is the second post focused on “serverless” AI with S3. The first one was about “classic” RAG. WTH is agentic RAG? Agentic RAG is the...","categories": ["storage","netapp","storagegrid","s3","ai","analytics"],
        "tags": ["rag","datalake","inferencing","agentic"],
        "url": "/2026/08/28/datalake-agentic-rag-netapp-storagegrid.html",
        "teaser": null
      },{
        "title": "AWS buys DuckLabs and about DuckDB with NetApp storage",
        "excerpt":"(this post): AWS buys DuckLabs and about DuckDB with NetApp storage follow up post: DuckDB Quack server with NetApp Storage Introduction DuckLabs are getting acquired by AWS. The press release says: Together, we’ll make AWS analytics faster, simpler, and more cost-effective for customers. Why DuckDB I’ve been using DuckDB for...","categories": ["storage","netapp","storagegrid","s3","ai","analytics","e-series"],
        "tags": ["duckdb","spark","datalake","delta","iceberg","parquet"],
        "url": "/2026/08/31/duckdb-tpch.html",
        "teaser": null
      },{
        "title": "Lakekeeper with NetApp StorageGRID",
        "excerpt":"Lakekeeper Iceberg REST Catalog with NetApp E-Series Lakekeeper with NetApp StorageGRID (this post) Introduction In Part I, I blogged about Lakekeeper mostly with the focus on NetApp E-Series, although that post has a quick overview of Lakekeeper with StorageGRID as well. Long story short, the point of that post was...","categories": ["netapp","storage","analytics","storagegrid"],
        "tags": ["analytics","iceberg","lakekeeper","trino"],
        "url": "/2026/09/03/lakekeeper-iceberg-compression-snapshots.html",
        "teaser": null
      },{
        "title": "AI and analytics in hybrid cloud with Alluxio and NetApp StorageGRID",
        "excerpt":"Introduction I first wrote about Alluxio with StorageGRID in 2021, before that was a thing (in terms of official StorageGRID solutions). Alluxio and StorageGRID Hadoop Multi-Tiered Read-Write S3 cache Alluxio and NetApp StorageGRID Quick refresher on Alluxio: Alluxio is a distributed caching layer that sits between your object storage (S3,...","categories": ["netapp","storage","analytics","ai","storagegrid"],
        "tags": ["alluxio","hadoop","ai","s3"],
        "url": "/2026/09/04/alluxio-ai-analytics-storagegrid-hybrid-cloud.html",
        "teaser": null
      },{
        "title": "OpenSharing Iceberg tables on NetApp StorageGRID and E-Series",
        "excerpt":"Introduction I’ve blogged about OpenSharing a bunch of times. It is most exciting because it turns E-Series into a cost-effective data lakehouse store for exactly $0 and also provides sharing features for StorageGRID (including Volumes, i.e. file tables) useful in various hybrid cloud use cases. Some interesting possibilities that have...","categories": ["netapp","storage","analytics","storagegrid"],
        "tags": ["analytics","iceberg","opensharing","trino","versity"],
        "url": "/2026/09/07/opensharing-iceberg-netapp-eseries-storagegrid.html",
        "teaser": null
      },{
        "title": "The elusive data mobility for tables with OpenSharing, StorageGRID, E-Series",
        "excerpt":"Introduction As we all know, S3 solved main challenges related to data sharing in hybrid multi-cloud environments years ago. Reverse proxying and caching made sharing for blobs easy in the 2010s. Consider “backup to S3”, for example. That was solved 10 years ago (the movement of blobs to/from AWS S3)...","categories": ["netapp","storage","analytics","storagegrid"],
        "tags": ["iceberg","opensharing","versity","cloud"],
        "url": "/2026/09/08/opensharing-data-mobility-netapp-eseries-storagegrid.html",
        "teaser": null
      },{
        "title": "DuckDB Quack server with NetApp E-Series",
        "excerpt":"Introduction In a recent post I wrote about DuckDB with E-Series (and ran some casual performance tests). What I didn’t do is focus more on the new Quack server, how it differs from hosting regular “in-process” DuckDB on block storage, and how remote access affects the performance compared to local...","categories": ["storage","netapp","ai","analytics","e-series"],
        "tags": ["duckdb","quack","datalake","iceberg","parquet"],
        "url": "/2026/09/14/duckdb-quack-netapp-storage.html",
        "teaser": null
      },{
        "title": "SGAC v0.2.4",
        "excerpt":"Last weekend I opened the StorageGRID S3 API port to the world to see what happens. Unsurprisingly, there are plenty of morons out there who try to gain access. Highlighted in yellow: the idiots get HTTP 40x on everything because I don’t have any buckets or objects with public/anonymous access...","categories": ["projects","storage","netapp","storagegrid","s3"],
        "tags": ["audit","log","sgac","compliance","access"],
        "url": "/2026/09/14/sgac-storagegrid-audit-v024.html",
        "teaser": null
      },{
        "title": "Ray framework with NetApp E-Series and StorageGRID",
        "excerpt":"Part 1: Ray framework with NetApp E-Series and StorageGRID (this post) Part 2: Ray checkpointing with BeeGFS and StorageGRID What is Ray They say… Ray is an open source unified framework for scaling AI and Python applications. It provides a simple, universal API for building distributed applications that can scale...","categories": ["storage","netapp","storagegrid","s3","ai"],
        "tags": ["ray","vgw","eseries","versity","ml","analytics","beegfs","checkpoint"],
        "url": "/2026/09/16/ray-framework-netapp-storagegrid-eseries.html",
        "teaser": null
      },{
        "title": "Enable PiT backup of NetApp StorageGRID buckets with sg-cosi",
        "excerpt":"Introduction Let’s say I manage a StorageGRID tenant account with dozens of technical users. Some want to backup their StorageGRID buckets to another on-premises S3 object store. It must be convenient, easy, affordable. There’s no PII or confidential data involved. Some users’ data on StorageGRID is already encrypted with client-side...","categories": ["netapp","storage","kubernetes","s3"],
        "tags": ["backup","snapshot","storagegrid","cosi","projects","bucket-branch"],
        "url": "/2026/09/18/storagegrid-s3-cosi-snapshot-leases.html",
        "teaser": null
      },{
        "title": "Ray checkpointing with BeeGFS and StorageGRID",
        "excerpt":"Part 1: Ray framework with NetApp E-Series and StorageGRID Part 2: Ray checkpointing to BeeGFS/E-Series and StorageGRID (this post) Introduction The first post on Ray framework with NetApp E-Series already covers checkpointing to BeeGFS. Since that post got very long, this one will focus on the missing (and optional) second...","categories": ["storage","netapp","storagegrid","s3","ai"],
        "tags": ["ray","ml","eseries","analytics","beegfs","checkpoint"],
        "url": "/2026/09/19/ray-framework-beegfs-storagegrid-checkpoint.html",
        "teaser": null
      },{
        "title": "SGAC v0.3.0",
        "excerpt":"Introduction After last week’s v0.2.4 update to StorageGRID Audit-log Converter aka SGAC, this weekend I wound down the Python version. What’s new in SGAC v0.3.0 SGAC v0.3.0 is Go-only. It’s about 800% faster (not entirely fair due to no console output in SGAC (Go)), but performance was never a problem...","categories": ["projects","storage","netapp","storagegrid","s3"],
        "tags": ["audit","log","sgac","compliance","access"],
        "url": "/2026/09/20/sgac-storagegrid-audit-v030.html",
        "teaser": null
      },{
        "title": "YugabyteDB with NetApp EF-Series storage",
        "excerpt":"Introduction While reading the YugabyteDB documentation today, I spotted another example that shows why E-Series is the right NetApp tool for the job. When YugabyteDB creates a snapshot, it does not physically copy the data; instead, it creates hard links to all the relevant files. These links reside on the...","categories": ["storage","netapp","analytics","ai"],
        "tags": ["yugabytedb","eseries","database"],
        "url": "/2026/09/21/yugabytedb-netapp-storage-eseries.html",
        "teaser": null
      },{
        "title": "OpenSharing E-Series data using Assume Role With WebIdentity",
        "excerpt":"Introduction Databricks saw it first, of course, that’s why they came up with it - but, compared to some “storage experts”, I think I’ve done rather well and realized the potential the day I first learned about OpenSharing. Thanks to OpenSharing, if you know what you’re doing, you can park...","categories": ["netapp","storage","analytics"],
        "tags": ["versity","eseries","vgw","AssumeRoleWithWebIdentity","opensharing"],
        "url": "/2026/09/24/opensharing-assume-web-role-with-identity.html",
        "teaser": null
      },{
        "title": "Improved Kompromise webhook for NetApp StorageGRID",
        "excerpt":"Introduction Kompromise is v2 of my PoC project for S3-based data pipelines with NetApp StorageGRID and Versity S3 Gateway, based on last year’s “GO NATS!”. It aims to create a no-nonsense, fully functional, production-worthy pipeline demonstration. The first Kompromise post last June (link above) was the initial “alpha-grade” stack. Since...","categories": ["storage","s3","ai","analytics","projects"],
        "tags": ["events","s3","storagegrid","ais","nvidia","pipeline","nats","webhook","e-series"],
        "url": "/2026/09/27/kompromise-webhook-notifications-storagegrid.html",
        "teaser": null
      },{
        "title": "Kompromise - demo stack with Webhooks, S3 caching and indexing for NetApp StorageGRID",
        "excerpt":"Introduction I’ve written several posts on Kompromise (you may read the first one here), my PoC project for Kubernetes data pipelines based on NetApp StorageGRID and EF-Series. I feel it’s almost finished now so I’ll create a “release” post and make small updates as I finalize Kompromise. What it does...","categories": ["storage","s3","ai","analytics","projects"],
        "tags": ["events","s3","storagegrid","ais","nvidia","pipeline","nats","webhook","e-series","embeddings","vectors"],
        "url": "/2026/09/29/kompromise-storagegrid-search-processing.html",
        "teaser": null
      },{
        "title": "Using Kompromise Webhook for automated S3 log indexing",
        "excerpt":"Introduction Kompromise is my personal reference/demo stack for S3-related stuff - mostly NetApp StorageGRID and Versity S3 Gateawy, as you can tell from blog archives. I haven’t finished it yet, but I’m testing what seems like an acceptable beta version and it’s looking good. New Kompromise Webhook for StorageGRID is...","categories": ["storage","s3","ai","analytics","projects"],
        "tags": ["events","s3","storagegrid","pipeline","nats","webhook","e-series","quickwit"],
        "url": "/2026/10/02/kompromise-quickwit-netapp-eseries.html",
        "teaser": null
      },{
        "title": "Feed StorageGRID 12 data to Elasticsearch 9 indexes with Kompromise",
        "excerpt":"Introduction StorageGRID has two integrations with Elasticsearch. I blogged about them here: there’s Search and there’s (indirect, via Logstash, but it’s part of ELK stack) Logging. This post is about Search (not Logging). Let’s see if we can integrate StorageGRID 12.1 and Elasticsearch 9 better using Kompromise. This was already...","categories": ["storage","s3","ai","analytics","projects"],
        "tags": ["events","notifications","s3","storagegrid","e-series","elasticsearch","opensearch"],
        "url": "/2026/10/03/kompromise-elasticsearch-storagegrid-search.html",
        "teaser": null
      },{
        "title": "Kompromise, SGII, StorageGRID and Instaclustr OpenSearch",
        "excerpt":"Introduction This post builds upon other work, mostly Kompromise and sg-cosi, especially with the recent addition of Snapshot Leases in the latter. In that linked Kompromise post you can see how it receives and enriches StorageGRID events before creating index entries in Elasticsearch. This post is another take on that,...","categories": ["storage","s3","ai","analytics","projects","instaclustr"],
        "tags": ["events","notifications","s3","storagegrid","opensearch","kafka","starburst"],
        "url": "/2026/10/08/kompromise-storagegrid-instaclustr-opensearch.html",
        "teaser": null
      },{
        "title": "Auto-generate vector embeddings for StorageGRID using Instaclustr OpenSearch",
        "excerpt":"This is a multi-part post: PART 1 (this post): Auto-generate vector embeddings for StorageGRID using Instaclustr OpenSearch Part 2: Custom manual Kompromise pipeline for StorageGRID and Instaclustr OpenSearch (WIP) Introduction You have, or plan to buy, StorageGRID and do something more with it - such as some “AI stuff”. To...","categories": ["storage","s3","ai","analytics","projects","instaclustr"],
        "tags": ["s3","storagegrid","opensearch","embeddings","vectors","pipeline"],
        "url": "/2026/10/13/storagegrid-instaclustr-opensearch-embeddings.html",
        "teaser": null
      },{
        "title": "Dump Elasticsearch 9.5 snapshots to shared NetApp filesystem",
        "excerpt":"Introduction In my opinion, S3 is the only valid choice for Elasticsearch snapshot destination. Some users of on-premises Elasticsearch prefer to use a shared filesystem. Maybe they think the cost is lower (it’s likely not), or don’t want to have on-premises S3 (that’s fine, but there’s no other place big...","categories": ["storage","analytics"],
        "tags": ["analytics","snapshot","e-series","elasticsearch","elk","ilm","beegfs","storagegrid"],
        "url": "/2026/10/14/elasticsearch-dump-shared-filesystem-netapp.html",
        "teaser": null
      },{
        "title": "Custom embeddings for StorageGRID with Instaclustr OpenSearch based on Kompromise",
        "excerpt":"PART 1: Auto-generate vector embeddings for StorageGRID using Instaclustr OpenSearch Part 2 (this post): Custom Kompromise pipeline for StorageGRID and Instaclustr OpenSearch Introduction In Part 1 we saw how Instaclustr OpenSearch can easily and quickly create embeddings in an automated way. We also realized that, to integrate StorageGRID with this...","categories": ["storage","s3","analytics","instaclustr","ai"],
        "tags": ["s3","storagegrid","opensearch","kompromise"],
        "url": "/2026/10/14/kompromise-instaclustr-opensearch-workflow.html",
        "teaser": null
      },{
        "title": "Elasticsearch 9.5 snapshots with Versity S3 and E-Series",
        "excerpt":"Introduction Barely a day after I discovered BeeGFS can serve as shared POSIX target for Elasticsearch 9 snapshots, Versity v1.9.0 came out. I had Elasticsearch 9 still running, so… Workflow You don’t have to do anything special. My setup was: Bare metal server with Versity Gateway v1.9.0 (you can also...","categories": ["storage","analytics"],
        "tags": ["snapshot","e-series","elasticsearch","elk","ilm","versity","vgw"],
        "url": "/2026/10/15/elasticsearch-snapshot-to-vgw-eseries.html",
        "teaser": null
      },{
        "title": "S2S3 - NAS Share to S3 copy utility",
        "excerpt":"Objective You have a bunch of unstructured data scattered on dozens of NAS shares spread across several NAS clusters and want to put it to good use: Enable it for simple, secure and efficient WAN access over HTTPS from your other sites or public cloud (check out OpenSharing if you...","categories": ["storage","analytics","eseries","netapp","projects"],
        "tags": ["nas","s3","storagegrid","versity","migration","rclone"],
        "url": "/2026/10/22/s2s3-share-to-s3-tool.html",
        "teaser": null
      },{
        "title": "New EPA 4.1 and Victoria Logs S3 tiering feature",
        "excerpt":"EPA (E-Series Performance Analyzer) 4.1.0 EPA 4.1.0 gathers selected additional or new metrics from SANtricity 12.1, related to NVMe, RoCE, and host performance. I didn’t put them in Grafana because the figures look funny. In SANtricity UI (host-facing network throughput): While I get this from RDMA-only host-side traffic monitor (and...","categories": ["storage","analytics","eseries","netapp","projects"],
        "tags": ["epa","s3","storagegrid","versity","victorialogs"],
        "url": "/2026/10/26/epa41-victoria-logs-s3.html",
        "teaser": null
      },{
        "title": "S2S3 v0.3.0 adds native Windows x64 client with SMB 3 support",
        "excerpt":"WTF is S2S3? See here. It’s a share-and-bucket inventory-related utility for NAS to S3 migrations. What’s new: with v0.3.0 (and v0.2.0 before that, but minor improvements happened since), native Windows x64 executable is available. s2s3.exe, baby! S2S3 for Windows can scan SMB 3 shares … annnnd, the rest of it...","categories": ["storage","analytics","eseries","netapp","projects"],
        "tags": ["nas","s3","storagegrid","versity","migration","rclone"],
        "url": "/2026/10/29/s2s3-share-to-s3-tool-030.html",
        "teaser": null
      },{
        "title": "S2S3 Feeder for distributed NAS to S3 copying",
        "excerpt":"Introduction WTF is S2S3? See here. It’s a share-and-bucket inventory-related utility for NAS to S3 migrations. In other words, S2S3 can’t copy on its own - it provides canned recipes, but leaves that choice to the user. See that post for more. After the initial release, a Windows-native S2S3 client...","categories": ["storage","analytics","netapp","projects"],
        "tags": ["nas","s3","storagegrid","versity","migration","rclone","agentic-ai","rag","embeddings","unstructured.io"],
        "url": "/2026/11/01/s2s3-feeder.html",
        "teaser": null
      },{
        "title": "Ragdoll for RAG with SurrealDB and StorageGRID S3",
        "excerpt":"Introduction As demonstrated in S3-only RAG demos S3-only RAG and Datalake-ish RAG posts, you can run RAG only off StorageGRID. It’s still not the best experience for all scenarios, but it’s getting there. This one doesn’t try to maximize the use of S3, but it is related to the previous...","categories": ["storage","ai","netapp","projects"],
        "tags": ["s3","storagegrid","agentic-ai","rag","embeddings","surrealdb"],
        "url": "/2026/11/03/ragdoll-surrealdb-storagegrid.html",
        "teaser": null
      },{
        "title": "Semantic and lexical search with SereneDB and StorageGRID S3",
        "excerpt":"Introduction My previous post demonstrated an approach to creating RAG-ready search index with documents in a StorageGRID bucket and indexes in a database. This post shows a different approach (to avoid repetition and highlight its differences) with SereneDB. Differences Examples in this post do not use chunking. Index (and results)...","categories": ["storage","ai","netapp","projects"],
        "tags": ["s3","storagegrid","agentic-ai","rag","embeddings","serenedb","ragdoll"],
        "url": "/2026/11/04/ragdoll-serenedb-storagegrid.html",
        "teaser": null
      },{
        "title": "TopoLVM CSI with NetApp E-Series for modern analytics and AI",
        "excerpt":"Why NetApp Trident CSI dropped support for E-Series years ago, but demand for Kubernetes with E-Series must have tripled or quadrupled since. All major applications in the 20s manage own storage on their own and by 2026 everything what’s left has become can be managed by orchestrators, especially AI-assisted ones....","categories": ["storage","e-series","kubernetes"],
        "tags": ["topolvm","netapp","csi","cybozu"],
        "url": "/2026/11/06/topo-lvm-netapp-santricity-e-series.html",
        "teaser": null
      },{
        "title": "CetraFS, Proxmox and NetApp EF-Series NVMe/RoCE",
        "excerpt":"Introduction CetraFS is on Github: kernel and userspace code for cetrafs, a clustered, shared-disk filesystem for Linux TFM is here. Disclaimer from the status section: Beta software Okay, that aside, if you run PVE with E-Series and want to kick tires on several LUNs, why the heck not? Setup I...","categories": ["storage","e-series","virtualization"],
        "tags": ["ef-series","e-series","netapp","nvme","roce","rdma","trixie","debian","pve","proxmox","CetraFS"],
        "url": "/2026/11/07/proxmox-pve-netapp-eseries-cetrafs.html",
        "teaser": null
      },{
        "title": "Use SGII and sg-cosi to provide access to AI in public cloud",
        "excerpt":"Introduction Recently I saw a pretty funny workflow-come-book for “solving” data access for AI in a hybrid cloud scenario where “AI” is in the cloud. Similar to my previous post: documents used to create embeddings are accessed from the cloud embeddings are created in the cloud (vector DB is in...","categories": ["storage","netapp","projects","ai"],
        "tags": ["s3","storagegrid","rag","cloud","cosi","sgii"],
        "url": "/2026/11/09/sgii-for-agentic-hybrid-cloud-use-cases.html",
        "teaser": null
      },{
        "title": "Windows Server 2028 (Preview) with NetApp SolidFire",
        "excerpt":"Introduction Unlike most people in customer-facing roles, I always look after products I recommend to customers and I do it for as long as I can. SolidFire Collector (old NetApp HCI Collector) is still around and maintained SolidFire Ansible collection is still around and maintained SolidFire CSI driver was released...","categories": ["storage","solidfire"],
        "tags": ["2025","iscsi","netapp","server","solidfire","windows"],
        "url": "/2026/11/18/windows-2028-preview-netapp-solidfire.html",
        "teaser": null
      },{
        "title": "Use SGII to for easy periodic indexing in Elasticsearch",
        "excerpt":"Introduction Yesterday I realized I accidentally uploaded SHA checksum files instead of binaries to SGII Releases for v0.1.3. I corrected that mistake, so SGII binaries for that version are available for download. While doing that, I realized I should probably do another SGII post about a simple indexing workflow. The...","categories": ["storage","netapp","projects","ai"],
        "tags": ["s3","storagegrid","rag","elasticsearch","sgii"],
        "url": "/2026/11/20/sgii-index-storage-grid-inventory-elasticsearch.html",
        "teaser": null
      },{
        "title": "S3 Tag-on-Upload with Kompromise Lite and StorageGRID",
        "excerpt":"Introduction This is the second time I’m saying this - the second half of 2026 has been more interesting because I blew the first half on fixing potholes and couldn’t do only the things I wanted to do. The second half has been mostly about what I wanted to do...","categories": ["storage","netapp","projects","ai"],
        "tags": ["s3","storagegrid","kompromise","mcp","kafka","antivirus","malware","scanning","milf"],
        "url": "/2026/11/21/kompromise-lite-s3-tag-on-upload.html",
        "teaser": null
      },{
        "title": "Keep going with NetApp SolidFire MCP server",
        "excerpt":"Introduction My Build NetApp SolidFire MCP server post was done in the relatively early days of MCP servers in VS Code, when Bash scripts were enough. It was also very basic, more of an encouragement to consider creating your own. Since I’ve been working with MCP again, I thought to...","categories": ["storage","ai","solidfire"],
        "tags": ["agent","ai","mcp","netapp","solidfire"],
        "url": "/2026/11/23/keep-going-with-netapp-solidfire-mcp-server.html",
        "teaser": null
      },{
        "title": "The other NetApp EF80L",
        "excerpt":"Here’s the NetApp EF80L, in which “L” means Lustre. How about this? An EF80L where L stands for Linux with the optional small Kubernetes distribution such as k0rdent k0? TopoLVM or my SANtricity CSI Rook (Ceph on Kubernetes) with EF Series or just Ceph on bare metal (i.e. Controller B),...","categories": ["storage","e-series","kubernetes"],
        "tags": ["topolvm","netapp","csi","cybozu","ef80l","lustre"],
        "url": "/2026/11/24/the-other-netapp-ef80l.html",
        "teaser": null
      },{
        "title": "Optional Victoria Logs in EPA stack",
        "excerpt":"Introduction Since I removed MEL codes in EPA 4.0.0 beta 1, a separate how-to was created for the proper way to handle that, with instructions for a leading logging application (Forward E-Series SANtricity logs to Victoria Logs syslog receiver). Since Victoria Logs works well and can meet a variety of...","categories": ["storage","e-series","monitoring"],
        "tags": ["netapp","santricity","logs","epa","syslog","victoria-logs","soar","siem"],
        "url": "/2026/11/25/epa-optional-victoria-logs.html",
        "teaser": null
      },{
        "title": "StorageGRID Audit-log Converter (SGAC) v0.5.0",
        "excerpt":"SGAC v0.5.0 makes small changes to the table schema. New columns are version_id, delete_marker_version_id, and request_user_urn. With that, we can search by S3 object version ID. While I may have several keys named cat.mp4, I may care only about one particular version of it. SGAC Go didn’t extract that detail...","categories": ["projects","storage","netapp","storagegrid","s3"],
        "tags": ["audit","log","sgac","compliance","access"],
        "url": "/2026/11/25/sgac-storagegrid-audit-v050.html",
        "teaser": null
      },{
        "title": "Storage plugins for Proxmox 9.3 with NetApp SolidFire (Firemox) and E-Series (SANmox)",
        "excerpt":"PVE 9.3.1 Proxmox 9.3.1 has been released. Among the noteworthy changes that I care about professionally: An improved (but not by much) storage plugin API NVMe/TCP is built in now. Until 9.3, the nvme package wasn’t installed by default and NVMe wasn’t officially supported Shared LVM functionality is now fully...","categories": ["projects","storage","netapp","solidfire","virtualization"],
        "tags": ["pve","iscsi","plugin","proxmox","firemox"],
        "url": "/2026/11/26/promox-93-netapp-solidfire-plugin.html",
        "teaser": null
      },{
        "title": "Storage QoS tools in NetApp SolidFire MCP server v1.1.0",
        "excerpt":"For the few remaining SolidFire users out there, if you are automating infrastructure monitoring or management, my recently released SolidFire MCP Server is a decent building block: Permissive OSS For a storage OS that is worthy of automation. I automate SANtricity because I have to, in order to do things...","categories": ["storage","ai","solidfire"],
        "tags": ["agent","ai","mcp","netapp","solidfire"],
        "url": "/2026/11/29/solidfire-mcp-110.html",
        "teaser": null
      },{
        "title": "StorageGRID archiving - how it started vs how it's going",
        "excerpt":"How it started Optionally, each of your StorageGRID system’s data center sites can be deployed with an Archive Node, which allows you to connect to a targeted external archival storage system, such as Tivoli Storage Manager (TSM). - source So, StorageGRID admin creates an “archive node” role where Tivoli client...","categories": ["storage","ai","storagegrid"],
        "tags": ["s3","tivoli","archiving","opensharing"],
        "url": "/2026/11/29/storagegrid-archive-cloud-pools-opensharing.html",
        "teaser": null
      },{
        "title": "OpenSharing enhances security of MCP with on-premises Object Stores",
        "excerpt":"My previous post showed how OpenSharing solves several problems people create when they use Cloud Storage Pools to solve other problems. Here’s another thing I just realized: Without OpenSharing, the client - and MCP server - normally need access to S3 keys when the MCP server helps with something that...","categories": ["storage","ai","storagegrid"],
        "tags": ["s3","mcp","opensharing","powershell"],
        "url": "/2026/12/01/storagegrid-mcp-opensharing.html",
        "teaser": null
      },{
        "title": "NodeJS client for SANtricity (NetApp E-Series)",
        "excerpt":"How can NodeJS users approach SANtricity automation Simplest answer: create your SANtricity client Another answer: use my SANtricity client library for NodeJS server-side program. It uses Node APIs and Pyodide. import { createClient } from \"santricity-client\"; const client = await createClient({ baseUrl: \"https://array01.example.com:8443/devmgr/v2\", username: \"admin\", password: \"secret\", systemId: \"600A098000F63714000000005E79C17C\", releaseVersion:...","categories": ["storage","e-series","projects"],
        "tags": ["netapp","javascript","nodejs","santricity"],
        "url": "/2026/12/04/santricity-client-nodejs.html",
        "teaser": null
      },{
        "title": "SANmox Web UI for Proxmox with NetApp SANtricity (NVMe/RoCE)",
        "excerpt":"Introduction I’m not a big fan of Proxmox VE’s storage plugin approach and the repeated sabotage of NVMe/RoCE. You can read the details here. Executive summary: If your E-Series uses one of the supported protocols, such as iSCSI, you can use the PVE UI or CLI after you create and...","categories": ["storage","e-series","projects"],
        "tags": ["netapp","javascript","nodejs","santricity"],
        "url": "/2026/12/06/eseries-santricity-pve-ui.html",
        "teaser": null
      },{
        "title": "Query StorageGRID audit logs from a Web or text UI",
        "excerpt":"Introduction As those who read this blog may know, SGAC (StorageGRID Auditlog Converter) is no longer OSS, which saves me time and effort. Since the recent update, the utility looks reasonably usable. Because of that, now I can take the next step and do the AI stuff. SGAC can convert...","categories": ["storage","e-series","ai","projects"],
        "tags": ["netapp","storagegrid","audit","siem","mcp"],
        "url": "/2026/12/06/sgac-mcp-server-siem-support-storagegrid.html",
        "teaser": null
      },{
        "title": "SGII and Parquet for semantic search with StorageGRID",
        "excerpt":"Introduction Months ago, I wrote a post about an entirely S3-based RAG and chatbot use case. The idea was to demonstrate how we don’t “need a search engine” or “vector database” for all AI use cases. Static S3-based files already work fine for many use cases. This post expands on...","categories": ["storage","e-series","ai","projects"],
        "tags": ["netapp","storagegrid","search","embeddings","sgii","rag","FINITE_VECTOR","parquet"],
        "url": "/2026/12/07/sgii-semantic-search-rag-parquet.html",
        "teaser": null
      },{
        "title": "Thin Provisioning with E-Series on SANtricity 12.1",
        "excerpt":"The only way to get Thin Provisioning work on SANtricity 12.1: On E-Series E4000 models (other models won’t work; E5700 and older non-EF worked, too) with DDP (classic RAID won’t work) and RAID 6-style (RAID 1-style volumes on DDP won’t work) The docs tell you to use smcli because they...","categories": ["storage","e-series"],
        "tags": ["santricity","thin","tp","thin-provisioning"],
        "url": "/2026/12/08/eseries-thin-volumes.html",
        "teaser": null
      },{
        "title": "StorageGRID security with AI clients",
        "excerpt":"When it comes to running AI workloads with StorageGRID, you may not find much information upstream, but you can get some here. The worst thing you can do is to stay where you are (“You are here”) and just let agents join the party. Here are some precautions you can...","categories": ["storage","e-series","ai","projects"],
        "tags": ["netapp","storagegrid","security","ai","agents","cosi","sandbox"],
        "url": "/2026/12/08/storagegrid-agents-security.html",
        "teaser": null
      },{
        "title": "SolidFire Collector v2.2.7",
        "excerpt":"SFC v2.2.7 SolidFire Collector (SFC) v2.2.7 has been released. What’s new and noteworthy: Refresh of all major packages - InfluxDB 3, SFC base OS and the optional Versity S3 Gateway (if you tier InfluxDB data to Versity S3 Gateway attached to E-Series with NL-SAS, for example) InfluxDB dashboard for SQL...","categories": ["storage","solidfire","projects"],
        "tags": ["influxdb","mcp","monitoring","metrics","pqc","fio","aiops"],
        "url": "/2026/12/11/sfc-solidfire-collector-227.html",
        "teaser": null
      },{
        "title": "This blog in 2026",
        "excerpt":"How it’s been going A year ago, I wrote what I thought about this blog in 2025 and what I expected in 2026. That post had a wish list of objectives I had hoped I could achieve in 2026: as I write about this blog in 2026 I will comment...","categories": ["meta"],
        "tags": ["blog","meta","projects"],
        "url": "/2026/12/14/this-blog-in-2026.html",
        "teaser": null
      },{
    "title": "About this site",
    "excerpt":"About me I create solutions. The blog title and motto come from the theory of human action (praxeology). Disclaimer The content of this site and opinions expressed on it are personal. The site does not provide technical or other advice to my employer’s customers or other people out there. Content...","url": "https://blog.scaleoutsean.com/about/"
  },{
    "title": "Posts by Category",
    "excerpt":" ","url": "https://blog.scaleoutsean.com/categories/"
  },{
    "title": "Docochat",
    "excerpt":"   This chat is only for NetApp StorageGRID software v12.1   Chat is very rate-limited to roughly 1 query/min. You may get the 429 error after that.   Start a new chat when changing topic of inquiry       ","url": "https://blog.scaleoutsean.com/docochat/"
  },{
    "title": "Docosearch",
    "excerpt":"   Demo of hybrid search for StorageGRID 12.1   Source is in Markdown-formatted files on S3   Known limitation: search script does not redirect to the NetApp docs site (it can be done, but in my own internal search I have no need for it)         ","url": "https://blog.scaleoutsean.com/docosearch/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/"
  },{
    "title": "Page Archive",
    "excerpt":"About this site Posts by Category Docochat Docosearch Home Page Archive Post Archive Projects Posts by Tag Posts by Year hci kubernetes netapp rancher solidfire github dark mode certificate postman devops plugin provider terraform hcc log logging powershell qos e-series eseries fc fibre channel iscsi performance api python f5 ingress...","url": "https://blog.scaleoutsean.com/page-archive/"
  },{
    "title": "Post Archive",
    "excerpt":"This blog in 2026 2026-12-14 00:00 7 minute read What worked, what didn’t, what is next for 2027 SolidFire Collector v2.2.7 2026-12-11 00:00 5 minute read What is new and noteworthy in latest SolidFire Collector StorageGRID security with AI clients 2026-12-08 00:00 3 minute read A view on AI security...","url": "https://blog.scaleoutsean.com/archive/"
  },{
    "title": "Projects",
    "excerpt":"Presentations This is a recent and experimental section added in April 2026. I manually create simple, accessible presentation-like notes in the HTML format for the situations where sharing in the browser is better overall. Presentation Description NetApp E-Series in Proxmox Ecosystem Presentation on NetApp E-Series with Proxmox (PVE, PBS) NetApp...","url": "https://blog.scaleoutsean.com/projects.html"
  },{
    "title": "Posts by Tag",
    "excerpt":" ","url": "https://blog.scaleoutsean.com/tags/"
  },{
    "title": "Posts by Year",
    "excerpt":" ","url": "https://blog.scaleoutsean.com/year-archive/"
  },{
    "title": "hci",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/hci/"
  },{
    "title": "kubernetes",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/kubernetes/"
  },{
    "title": "netapp",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/netapp/"
  },{
    "title": "rancher",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/rancher/"
  },{
    "title": "solidfire",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/solidfire/"
  },{
    "title": "github",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/github/"
  },{
    "title": "dark mode",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/dark-mode/"
  },{
    "title": "certificate",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/certificate/"
  },{
    "title": "postman",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/postman/"
  },{
    "title": "devops",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/devops/"
  },{
    "title": "plugin",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/plugin/"
  },{
    "title": "provider",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/provider/"
  },{
    "title": "terraform",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/terraform/"
  },{
    "title": "hcc",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/hcc/"
  },{
    "title": "log",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/log/"
  },{
    "title": "logging",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/logging/"
  },{
    "title": "powershell",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/powershell/"
  },{
    "title": "qos",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/qos/"
  },{
    "title": "e-series",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/e-series/"
  },{
    "title": "eseries",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/eseries/"
  },{
    "title": "fc",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/fc/"
  },{
    "title": "fibre channel",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/fibre-channel/"
  },{
    "title": "iscsi",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/iscsi/"
  },{
    "title": "performance",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/performance/"
  },{
    "title": "api",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/api/"
  },{
    "title": "python",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/python/"
  },{
    "title": "f5",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/f5/"
  },{
    "title": "ingress",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/ingress/"
  },{
    "title": "nginx",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/nginx/"
  },{
    "title": "backup",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/backup/"
  },{
    "title": "data protection",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/data-protection/"
  },{
    "title": "k10",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/k10/"
  },{
    "title": "kanister",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/kanister/"
  },{
    "title": "kasten",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/kasten/"
  },{
    "title": "trident",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/trident/"
  },{
    "title": "networking",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/networking/"
  },{
    "title": "vlan",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/vlan/"
  },{
    "title": "vmware",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/vmware/"
  },{
    "title": "vsphere",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/vsphere/"
  },{
    "title": "benchmark",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/benchmark/"
  },{
    "title": "diskspd",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/diskspd/"
  },{
    "title": "veeam",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/veeam/"
  },{
    "title": "beegfs",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/beegfs/"
  },{
    "title": "splunk",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/splunk/"
  },{
    "title": "vm",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/vm/"
  },{
    "title": "elasticsearch",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/elasticsearch/"
  },{
    "title": "elk",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/elk/"
  },{
    "title": "monitoring",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/monitoring/"
  },{
    "title": "visualization",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/visualization/"
  },{
    "title": "smartstore",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/smartstore/"
  },{
    "title": "storagegrid",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/storagegrid/"
  },{
    "title": "object versioning",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/object-versioning/"
  },{
    "title": "s3",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/s3/"
  },{
    "title": "nutanix",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/nutanix/"
  },{
    "title": "sizing",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/sizing/"
  },{
    "title": "cbs",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/cbs/"
  },{
    "title": "cloud backup",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/cloud-backup/"
  },{
    "title": "cloud backup service",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/cloud-backup-service/"
  },{
    "title": "ontap",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/ontap/"
  },{
    "title": "ontap select",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/ontap-select/"
  },{
    "title": "helm",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/helm/"
  },{
    "title": "velero",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/velero/"
  },{
    "title": "storage efficiency",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/storage-efficiency/"
  },{
    "title": "csi",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/csi/"
  },{
    "title": "container registry",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/container-registry/"
  },{
    "title": "docker",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/docker/"
  },{
    "title": "registry",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/registry/"
  },{
    "title": "arm64",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/arm64/"
  },{
    "title": "database",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/database/"
  },{
    "title": "vertica",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/vertica/"
  },{
    "title": "hcicollector",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/hcicollector/"
  },{
    "title": "exporter",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/exporter/"
  },{
    "title": "prometheus",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/prometheus/"
  },{
    "title": "solidfire-exporter",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/solidfire-exporter/"
  },{
    "title": "bc",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/bc/"
  },{
    "title": "dr",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/dr/"
  },{
    "title": "edge",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/edge/"
  },{
    "title": "photon iot",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/photon-iot/"
  },{
    "title": "duplicati",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/duplicati/"
  },{
    "title": "kvm",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/kvm/"
  },{
    "title": "cloud mirror",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/cloud-mirror/"
  },{
    "title": "cloud sync",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/cloud-sync/"
  },{
    "title": "cloudsync",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/cloudsync/"
  },{
    "title": "replication",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/replication/"
  },{
    "title": "sync",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/sync/"
  },{
    "title": "mirantis",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/mirantis/"
  },{
    "title": "az",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/az/"
  },{
    "title": "failure domain",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/failure-domain/"
  },{
    "title": "ha",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/ha/"
  },{
    "title": "pd",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/pd/"
  },{
    "title": "protection domain",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/protection-domain/"
  },{
    "title": "management",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/management/"
  },{
    "title": "mvip",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/mvip/"
  },{
    "title": "svip",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/svip/"
  },{
    "title": "duplicacy",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/duplicacy/"
  },{
    "title": "kopia",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/kopia/"
  },{
    "title": "rclone",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/rclone/"
  },{
    "title": "restic",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/restic/"
  },{
    "title": "restore",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/restore/"
  },{
    "title": "ddp",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/ddp/"
  },{
    "title": "onecollect",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/onecollect/"
  },{
    "title": "chap",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/chap/"
  },{
    "title": "iqn",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/iqn/"
  },{
    "title": "security",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/security/"
  },{
    "title": "alerting",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/alerting/"
  },{
    "title": "snmp",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/snmp/"
  },{
    "title": "audit",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/audit/"
  },{
    "title": "grafana",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/grafana/"
  },{
    "title": "telegraf",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/telegraf/"
  },{
    "title": "ilm",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/ilm/"
  },{
    "title": "go",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/go/"
  },{
    "title": "quay",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/quay/"
  },{
    "title": "redhat",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/redhat/"
  },{
    "title": "observability",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/observability/"
  },{
    "title": "sgac",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/sgac/"
  },{
    "title": "insight",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/insight/"
  },{
    "title": "alluxio",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/alluxio/"
  },{
    "title": "cache",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/cache/"
  },{
    "title": "caching",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/caching/"
  },{
    "title": "hadoop",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/hadoop/"
  },{
    "title": "hdfs",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/hdfs/"
  },{
    "title": "ram cache",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/ram-cache/"
  },{
    "title": "analytics",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/analytics/"
  },{
    "title": "digital ocean",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/digital-ocean/"
  },{
    "title": "coreos",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/coreos/"
  },{
    "title": "flatcar",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/flatcar/"
  },{
    "title": "linux",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/linux/"
  },{
    "title": "servicenow",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/servicenow/"
  },{
    "title": "rsync",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/rsync/"
  },{
    "title": "nextcloud",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/nextcloud/"
  },{
    "title": "cve",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/cve/"
  },{
    "title": "ontap s3",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/ontap-s3/"
  },{
    "title": "cloud",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/cloud/"
  },{
    "title": "wasabi",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/wasabi/"
  },{
    "title": "workflow",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/workflow/"
  },{
    "title": "ansible",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/ansible/"
  },{
    "title": "rbac",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/rbac/"
  },{
    "title": "gitops",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/gitops/"
  },{
    "title": "cinder",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/cinder/"
  },{
    "title": "driver",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/driver/"
  },{
    "title": "openstack",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/openstack/"
  },{
    "title": "provisioning",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/provisioning/"
  },{
    "title": "xena",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/xena/"
  },{
    "title": "csv",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/csv/"
  },{
    "title": "parquet",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/parquet/"
  },{
    "title": "sql",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/sql/"
  },{
    "title": "sql select",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/sql-select/"
  },{
    "title": "activeiq",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/activeiq/"
  },{
    "title": "aiq",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/aiq/"
  },{
    "title": "photon",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/photon/"
  },{
    "title": "curl",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/curl/"
  },{
    "title": "s3tester",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/s3tester/"
  },{
    "title": "kestra",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/kestra/"
  },{
    "title": "hashicorp",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/hashicorp/"
  },{
    "title": "nomad",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/nomad/"
  },{
    "title": "jupyter",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/jupyter/"
  },{
    "title": "report",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/report/"
  },{
    "title": "visualize",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/visualize/"
  },{
    "title": "platform",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/platform/"
  },{
    "title": "pmk",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/pmk/"
  },{
    "title": "rest server",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/rest-server/"
  },{
    "title": "lvm",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/lvm/"
  },{
    "title": "proxmox",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/proxmox/"
  },{
    "title": "ephemeral",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/ephemeral/"
  },{
    "title": "rest",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/rest/"
  },{
    "title": "object lock",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/object-lock/"
  },{
    "title": "tanzu",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/tanzu/"
  },{
    "title": "economics",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/economics/"
  },{
    "title": "spot.io",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/spot-io/"
  },{
    "title": "data management",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/data-management/"
  },{
    "title": "automation",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/automation/"
  },{
    "title": "kafka",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/kafka/"
  },{
    "title": "efficiency",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/efficiency/"
  },{
    "title": "apache",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/apache/"
  },{
    "title": "ozone",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/ozone/"
  },{
    "title": "lnn",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/lnn/"
  },{
    "title": "milvus",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/milvus/"
  },{
    "title": "search",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/search/"
  },{
    "title": "storage",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/storage/"
  },{
    "title": "vector-database",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/vector-database/"
  },{
    "title": "cassandra",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/cassandra/"
  },{
    "title": "xcp-ng",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/xcp-ng/"
  },{
    "title": "xen",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/xen/"
  },{
    "title": "xen server",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/xen-server/"
  },{
    "title": "apptainer",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/apptainer/"
  },{
    "title": "minio",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/minio/"
  },{
    "title": "nextflow",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/nextflow/"
  },{
    "title": "influxdb",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/influxdb/"
  },{
    "title": "rocky",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/rocky/"
  },{
    "title": "rocky linux",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/rocky-linux/"
  },{
    "title": "oracle",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/oracle/"
  },{
    "title": "timesten",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/timesten/"
  },{
    "title": "storage network",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/storage-network/"
  },{
    "title": "sbom",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/sbom/"
  },{
    "title": "container",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/container/"
  },{
    "title": "lxd",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/lxd/"
  },{
    "title": "capacity",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/capacity/"
  },{
    "title": "weka",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/weka/"
  },{
    "title": "weka.io",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/weka-io/"
  },{
    "title": "end of availability",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/end-of-availability/"
  },{
    "title": "eoa",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/eoa/"
  },{
    "title": "tensorstore",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/tensorstore/"
  },{
    "title": "compression",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/compression/"
  },{
    "title": "cloudflare",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/cloudflare/"
  },{
    "title": "containers",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/containers/"
  },{
    "title": "hybrid cloud",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/hybrid-cloud/"
  },{
    "title": "workers",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/workers/"
  },{
    "title": "fsnotify",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/fsnotify/"
  },{
    "title": "watch",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/watch/"
  },{
    "title": "hsm",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/hsm/"
  },{
    "title": "irods",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/irods/"
  },{
    "title": "epa",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/epa/"
  },{
    "title": "auth",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/auth/"
  },{
    "title": "jwt",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/jwt/"
  },{
    "title": "login",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/login/"
  },{
    "title": "santricity",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/santricity/"
  },{
    "title": "token",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/token/"
  },{
    "title": "instaclustr",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/instaclustr/"
  },{
    "title": "password",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/password/"
  },{
    "title": "script",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/script/"
  },{
    "title": "directpv",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/directpv/"
  },{
    "title": "lvm csi",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/lvm-csi/"
  },{
    "title": "topolvm",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/topolvm/"
  },{
    "title": "forwarding",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/forwarding/"
  },{
    "title": "syslog",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/syslog/"
  },{
    "title": "event",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/event/"
  },{
    "title": "mel",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/mel/"
  },{
    "title": "beeegfs",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/beeegfs/"
  },{
    "title": "ssd",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/ssd/"
  },{
    "title": "wear",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/wear/"
  },{
    "title": "flash",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/flash/"
  },{
    "title": "spot",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/spot/"
  },{
    "title": "reporting",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/reporting/"
  },{
    "title": "scripting",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/scripting/"
  },{
    "title": "overprovisioning",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/overprovisioning/"
  },{
    "title": "data broker",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/data-broker/"
  },{
    "title": "ransomware",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/ransomware/"
  },{
    "title": "snapshot",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/snapshot/"
  },{
    "title": "elastic",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/elastic/"
  },{
    "title": "metrics",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/metrics/"
  },{
    "title": "k8s",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/k8s/"
  },{
    "title": "kubevirt",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/kubevirt/"
  },{
    "title": "synchronization",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/synchronization/"
  },{
    "title": "volsync",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/volsync/"
  },{
    "title": "projects",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/projects/"
  },{
    "title": "mountpoint-s3",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/mountpoint-s3/"
  },{
    "title": "flatcar linux",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/flatcar-linux/"
  },{
    "title": "nfs",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/nfs/"
  },{
    "title": "rethin",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/rethin/"
  },{
    "title": "unmap",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/unmap/"
  },{
    "title": "consistency group",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/consistency-group/"
  },{
    "title": "cloudcasa",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/cloudcasa/"
  },{
    "title": "pvc",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/pvc/"
  },{
    "title": "azure",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/azure/"
  },{
    "title": "cbl-mariner",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/cbl-mariner/"
  },{
    "title": "gateway",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/gateway/"
  },{
    "title": "versity",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/versity/"
  },{
    "title": "logstash",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/logstash/"
  },{
    "title": "version",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/version/"
  },{
    "title": "versioning",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/versioning/"
  },{
    "title": "worm",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/worm/"
  },{
    "title": "object store",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/object-store/"
  },{
    "title": "thanos",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/thanos/"
  },{
    "title": "forward proxy",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/forward-proxy/"
  },{
    "title": "proxy",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/proxy/"
  },{
    "title": "reverse proxy",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/reverse-proxy/"
  },{
    "title": "squid",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/squid/"
  },{
    "title": "compliance",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/compliance/"
  },{
    "title": "filesytem",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/filesytem/"
  },{
    "title": "fscrawler",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/fscrawler/"
  },{
    "title": "indexing",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/indexing/"
  },{
    "title": "expand",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/expand/"
  },{
    "title": "pool",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/pool/"
  },{
    "title": "preservation",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/preservation/"
  },{
    "title": "shrink",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/shrink/"
  },{
    "title": "ai",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/ai/"
  },{
    "title": "generative ai",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/generative-ai/"
  },{
    "title": "gpt",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/gpt/"
  },{
    "title": "h2o",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/h2o/"
  },{
    "title": "lln",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/lln/"
  },{
    "title": "retention",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/retention/"
  },{
    "title": "statefulset",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/statefulset/"
  },{
    "title": "ec",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/ec/"
  },{
    "title": "erasure coding",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/erasure-coding/"
  },{
    "title": "policy",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/policy/"
  },{
    "title": "snapmirror",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/snapmirror/"
  },{
    "title": "polybase",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/polybase/"
  },{
    "title": "sql server",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/sql-server/"
  },{
    "title": "broker",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/broker/"
  },{
    "title": "memphis",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/memphis/"
  },{
    "title": "memphis.dev",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/memphis-dev/"
  },{
    "title": "message broker",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/message-broker/"
  },{
    "title": "queue",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/queue/"
  },{
    "title": "streaming",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/streaming/"
  },{
    "title": "clone",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/clone/"
  },{
    "title": "delta lake",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/delta-lake/"
  },{
    "title": "json",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/json/"
  },{
    "title": "nos",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/nos/"
  },{
    "title": "teradata",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/teradata/"
  },{
    "title": "vantage",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/vantage/"
  },{
    "title": "btrfs",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/btrfs/"
  },{
    "title": "fileystem",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/fileystem/"
  },{
    "title": "volumemode",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/volumemode/"
  },{
    "title": "zfs",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/zfs/"
  },{
    "title": "b2",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/b2/"
  },{
    "title": "backblaze",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/backblaze/"
  },{
    "title": "data",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/data/"
  },{
    "title": "sample",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/sample/"
  },{
    "title": "synthetic",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/synthetic/"
  },{
    "title": "volume",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/volume/"
  },{
    "title": "dpp",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/dpp/"
  },{
    "title": "ef300",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/ef300/"
  },{
    "title": "ef600",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/ef600/"
  },{
    "title": "simple backups",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/simple-backups/"
  },{
    "title": "simplebackups",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/simplebackups/"
  },{
    "title": "inf-01-00",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/inf-01-00/"
  },{
    "title": "mib",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/mib/"
  },{
    "title": "oid",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/oid/"
  },{
    "title": "versitygw",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/versitygw/"
  },{
    "title": "ef-series",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/ef-series/"
  },{
    "title": "iser",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/iser/"
  },{
    "title": "rdma",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/rdma/"
  },{
    "title": "custom",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/custom/"
  },{
    "title": "prtg",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/prtg/"
  },{
    "title": "traps",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/traps/"
  },{
    "title": "cg",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/cg/"
  },{
    "title": "r1",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/r1/"
  },{
    "title": "r10",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/r10/"
  },{
    "title": "raid1",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/raid1/"
  },{
    "title": "raid6",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/raid6/"
  },{
    "title": "volume group",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/volume-group/"
  },{
    "title": "repository",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/repository/"
  },{
    "title": "snapshot image",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/snapshot-image/"
  },{
    "title": "snapshot volume",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/snapshot-volume/"
  },{
    "title": "pgbench",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/pgbench/"
  },{
    "title": "postgresql",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/postgresql/"
  },{
    "title": "raid 1",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/raid-1/"
  },{
    "title": "raid 6",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/raid-6/"
  },{
    "title": "e-series perf analyzer",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/e-series-perf-analyzer/"
  },{
    "title": "psu",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/psu/"
  },{
    "title": "sensors",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/sensors/"
  },{
    "title": "temperature",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/temperature/"
  },{
    "title": "element",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/element/"
  },{
    "title": "hec",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/hec/"
  },{
    "title": "http event collector",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/http-event-collector/"
  },{
    "title": "pgvector",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/pgvector/"
  },{
    "title": "postgres",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/postgres/"
  },{
    "title": "rag",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/rag/"
  },{
    "title": "vector",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/vector/"
  },{
    "title": "nvidia",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/nvidia/"
  },{
    "title": "delegation",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/delegation/"
  },{
    "title": "roles",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/roles/"
  },{
    "title": "ntfs",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/ntfs/"
  },{
    "title": "retrim",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/retrim/"
  },{
    "title": "sdelete",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/sdelete/"
  },{
    "title": "trim",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/trim/"
  },{
    "title": "windows",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/windows/"
  },{
    "title": "checkpoint",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/checkpoint/"
  },{
    "title": "dcp",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/dcp/"
  },{
    "title": "distributed",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/distributed/"
  },{
    "title": "load",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/load/"
  },{
    "title": "pytorch",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/pytorch/"
  },{
    "title": "save",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/save/"
  },{
    "title": "torch",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/torch/"
  },{
    "title": "autoscaling",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/autoscaling/"
  },{
    "title": "keda",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/keda/"
  },{
    "title": "hardened",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/hardened/"
  },{
    "title": "antimalware",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/antimalware/"
  },{
    "title": "antivirus",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/antivirus/"
  },{
    "title": "av",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/av/"
  },{
    "title": "malware",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/malware/"
  },{
    "title": "scan",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/scan/"
  },{
    "title": "virus",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/virus/"
  },{
    "title": "hyper-v",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/hyper-v/"
  },{
    "title": "netapp hci",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/netapp-hci/"
  },{
    "title": "netapp storagegrid",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/netapp-storagegrid/"
  },{
    "title": "sds",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/sds/"
  },{
    "title": "broadcom",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/broadcom/"
  },{
    "title": "licensing",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/licensing/"
  },{
    "title": "confluent",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/confluent/"
  },{
    "title": "notifications",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/notifications/"
  },{
    "title": "dedup",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/dedup/"
  },{
    "title": "fast_dedup",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/fast-dedup/"
  },{
    "title": "incus",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/incus/"
  },{
    "title": "ubuntu",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/ubuntu/"
  },{
    "title": "media scan",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/media-scan/"
  },{
    "title": "grok",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/grok/"
  },{
    "title": "block size",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/block-size/"
  },{
    "title": "xfs",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/xfs/"
  },{
    "title": "hooks",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/hooks/"
  },{
    "title": "verda",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/verda/"
  },{
    "title": "ssd cache",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/ssd-cache/"
  },{
    "title": "best practices",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/best-practices/"
  },{
    "title": "firewall",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/firewall/"
  },{
    "title": "beegfs csi",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/beegfs-csi/"
  },{
    "title": "sfc",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/sfc/"
  },{
    "title": "elementos",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/elementos/"
  },{
    "title": "json-rpc",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/json-rpc/"
  },{
    "title": "jsonrpc",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/jsonrpc/"
  },{
    "title": "openapi",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/openapi/"
  },{
    "title": "swagger",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/swagger/"
  },{
    "title": "123456",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/123456/"
  },{
    "title": "histograms",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/histograms/"
  },{
    "title": "longhorny",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/longhorny/"
  },{
    "title": "schedule",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/schedule/"
  },{
    "title": "failback",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/failback/"
  },{
    "title": "failover",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/failover/"
  },{
    "title": "aws",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/aws/"
  },{
    "title": "openshift",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/openshift/"
  },{
    "title": "rcos",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/rcos/"
  },{
    "title": "red dot",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/red-dot/"
  },{
    "title": "ublock",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/ublock/"
  },{
    "title": "netapp e-series",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/netapp-e-series/"
  },{
    "title": "volume copy",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/volume-copy/"
  },{
    "title": "harvest",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/harvest/"
  },{
    "title": "cloudera",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/cloudera/"
  },{
    "title": "deduplication",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/deduplication/"
  },{
    "title": "embedding",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/embedding/"
  },{
    "title": "tiering",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/tiering/"
  },{
    "title": "agent",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/agent/"
  },{
    "title": "mcp",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/mcp/"
  },{
    "title": "opea",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/opea/"
  },{
    "title": "2025",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/2025/"
  },{
    "title": "server",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/server/"
  },{
    "title": "data pipeline",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/data-pipeline/"
  },{
    "title": "mlops",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/mlops/"
  },{
    "title": "reference",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/reference/"
  },{
    "title": "spark",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/spark/"
  },{
    "title": "stack",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/stack/"
  },{
    "title": "thinkparq",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/thinkparq/"
  },{
    "title": "tr-4890",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/tr-4890/"
  },{
    "title": "enumeration",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/enumeration/"
  },{
    "title": "scanning",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/scanning/"
  },{
    "title": "aistor",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/aistor/"
  },{
    "title": "clamav",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/clamav/"
  },{
    "title": "pipeline",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/pipeline/"
  },{
    "title": "pve",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/pve/"
  },{
    "title": "group snapshot",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/group-snapshot/"
  },{
    "title": "knn",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/knn/"
  },{
    "title": "s3 vectors",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/s3-vectors/"
  },{
    "title": "similarity",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/similarity/"
  },{
    "title": "opensearch",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/opensearch/"
  },{
    "title": "hcl",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/hcl/"
  },{
    "title": "windows admin center",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/windows-admin-center/"
  },{
    "title": "qlc",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/qlc/"
  },{
    "title": "wac",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/wac/"
  },{
    "title": "agents",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/agents/"
  },{
    "title": "beeond",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/beeond/"
  },{
    "title": "object",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/object/"
  },{
    "title": "post-quantum",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/post-quantum/"
  },{
    "title": "pq",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/pq/"
  },{
    "title": "pqc",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/pqc/"
  },{
    "title": "lockout",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/lockout/"
  },{
    "title": "kinetica",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/kinetica/"
  },{
    "title": "blog",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/blog/"
  },{
    "title": "meta",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/meta/"
  },{
    "title": "ceph",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/ceph/"
  },{
    "title": "tr-4549",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/tr-4549/"
  },{
    "title": "cli",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/cli/"
  },{
    "title": "library",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/library/"
  },{
    "title": "smcli",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/smcli/"
  },{
    "title": "module",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/module/"
  },{
    "title": "odx",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/odx/"
  },{
    "title": "vaai",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/vaai/"
  },{
    "title": "nvme",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/nvme/"
  },{
    "title": "windows server",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/windows-server/"
  },{
    "title": "disk group",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/disk-group/"
  },{
    "title": "golang",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/golang/"
  },{
    "title": "opentofu",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/opentofu/"
  },{
    "title": "pulumi",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/pulumi/"
  },{
    "title": "big data",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/big-data/"
  },{
    "title": "branch-bucket",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/branch-bucket/"
  },{
    "title": "bucket-snapshot",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/bucket-snapshot/"
  },{
    "title": "invalid key length",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/invalid-key-length/"
  },{
    "title": "openssh",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/openssh/"
  },{
    "title": "ssh",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/ssh/"
  },{
    "title": "roce",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/roce/"
  },{
    "title": "hardware",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/hardware/"
  },{
    "title": "documentation",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/documentation/"
  },{
    "title": "docs",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/docs/"
  },{
    "title": "trixie",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/trixie/"
  },{
    "title": "debian",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/debian/"
  },{
    "title": "k0s",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/k0s/"
  },{
    "title": "k0rdent",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/k0rdent/"
  },{
    "title": "snapshots",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/snapshots/"
  },{
    "title": "clones",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/clones/"
  },{
    "title": "talos linux",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/talos-linux/"
  },{
    "title": "ubuntu 26.04",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/ubuntu-26-04/"
  },{
    "title": "resolute-raccoon",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/resolute-raccoon/"
  },{
    "title": "santricity csi",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/santricity-csi/"
  },{
    "title": "pbs",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/pbs/"
  },{
    "title": "nl-sas",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/nl-sas/"
  },{
    "title": "frc",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/frc/"
  },{
    "title": "bcache",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/bcache/"
  },{
    "title": "hybrid",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/hybrid/"
  },{
    "title": "ef80",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/ef80/"
  },{
    "title": "ef50",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/ef50/"
  },{
    "title": "schnapps-shot",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/schnapps-shot/"
  },{
    "title": "repos",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/repos/"
  },{
    "title": "sanmox",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/sanmox/"
  },{
    "title": "workloads",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/workloads/"
  },{
    "title": "eck",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/eck/"
  },{
    "title": "logs",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/logs/"
  },{
    "title": "victoria-logs",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/victoria-logs/"
  },{
    "title": "vdo",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/vdo/"
  },{
    "title": "embeddings",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/embeddings/"
  },{
    "title": "qdrant",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/qdrant/"
  },{
    "title": "data-mover",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/data-mover/"
  },{
    "title": "oadp",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/oadp/"
  },{
    "title": "cloudnativepg",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/cloudnativepg/"
  },{
    "title": "ibm",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/ibm/"
  },{
    "title": "microk8s",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/microk8s/"
  },{
    "title": "ibm-block-csi",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/ibm-block-csi/"
  },{
    "title": "santricity-client",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/santricity-client/"
  },{
    "title": "rook",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/rook/"
  },{
    "title": "firemox",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/firemox/"
  },{
    "title": "solidfire-csi",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/solidfire-csi/"
  },{
    "title": "kv-cache",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/kv-cache/"
  },{
    "title": "cosi",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/cosi/"
  },{
    "title": "bucket-branch",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/bucket-branch/"
  },{
    "title": "iceberg",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/iceberg/"
  },{
    "title": "delta",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/delta/"
  },{
    "title": "opensharing",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/opensharing/"
  },{
    "title": "delta-lake",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/delta-lake/"
  },{
    "title": "compaction",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/compaction/"
  },{
    "title": "iot",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/iot/"
  },{
    "title": "volumes",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/volumes/"
  },{
    "title": "file-sharing",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/file-sharing/"
  },{
    "title": "lakekeeper",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/lakekeeper/"
  },{
    "title": "santricity-csi",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/santricity-csi/"
  },{
    "title": "message",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/message/"
  },{
    "title": "nats",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/nats/"
  },{
    "title": "jetstream",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/jetstream/"
  },{
    "title": "events",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/events/"
  },{
    "title": "ais",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/ais/"
  },{
    "title": "objectivefs",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/objectivefs/"
  },{
    "title": "fuse",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/fuse/"
  },{
    "title": "template",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/template/"
  },{
    "title": "linked-clone",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/linked-clone/"
  },{
    "title": "ssot",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/ssot/"
  },{
    "title": "tables",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/tables/"
  },{
    "title": "onelake",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/onelake/"
  },{
    "title": "lakebase",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/lakebase/"
  },{
    "title": "sharing",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/sharing/"
  },{
    "title": "deltasharing",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/deltasharing/"
  },{
    "title": "shortcut",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/shortcut/"
  },{
    "title": "messaging",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/messaging/"
  },{
    "title": "automq",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/automq/"
  },{
    "title": "fswa",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/fswa/"
  },{
    "title": "rst",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/rst/"
  },{
    "title": "hybrid-cloud",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/hybrid-cloud/"
  },{
    "title": "vgw",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/vgw/"
  },{
    "title": "nixl",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/nixl/"
  },{
    "title": "gds",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/gds/"
  },{
    "title": "datalake",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/datalake/"
  },{
    "title": "inferencing",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/inferencing/"
  },{
    "title": "lakefs",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/lakefs/"
  },{
    "title": "s3-files",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/s3-files/"
  },{
    "title": "cucomp",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/cucomp/"
  },{
    "title": "checkpointing",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/checkpointing/"
  },{
    "title": "agentic",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/agentic/"
  },{
    "title": "starfish",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/starfish/"
  },{
    "title": "hpc",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/hpc/"
  },{
    "title": "duckdb",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/duckdb/"
  },{
    "title": "trino",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/trino/"
  },{
    "title": "quack",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/quack/"
  },{
    "title": "access",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/access/"
  },{
    "title": "ray",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/ray/"
  },{
    "title": "ml",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/ml/"
  },{
    "title": "yugabytedb",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/yugabytedb/"
  },{
    "title": "AssumeRoleWithWebIdentity",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/assumerolewithwebidentity/"
  },{
    "title": "webhook",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/webhook/"
  },{
    "title": "vectors",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/vectors/"
  },{
    "title": "quickwit",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/quickwit/"
  },{
    "title": "starburst",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/starburst/"
  },{
    "title": "kompromise",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/kompromise/"
  },{
    "title": "nas",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/nas/"
  },{
    "title": "migration",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/migration/"
  },{
    "title": "victorialogs",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/victorialogs/"
  },{
    "title": "agentic-ai",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/agentic-ai/"
  },{
    "title": "unstructured.io",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/unstructured-io/"
  },{
    "title": "surrealdb",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/surrealdb/"
  },{
    "title": "serenedb",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/serenedb/"
  },{
    "title": "ragdoll",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/ragdoll/"
  },{
    "title": "cybozu",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/cybozu/"
  },{
    "title": "CetraFS",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/cetrafs/"
  },{
    "title": "sgii",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/sgii/"
  },{
    "title": "milf",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/milf/"
  },{
    "title": "ef80l",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/ef80l/"
  },{
    "title": "lustre",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/lustre/"
  },{
    "title": "soar",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/soar/"
  },{
    "title": "siem",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/siem/"
  },{
    "title": "tivoli",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/tivoli/"
  },{
    "title": "archiving",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/archiving/"
  },{
    "title": "javascript",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/javascript/"
  },{
    "title": "nodejs",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/nodejs/"
  },{
    "title": "FINITE_VECTOR",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/finite-vector/"
  },{
    "title": "thin",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/thin/"
  },{
    "title": "tp",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/tp/"
  },{
    "title": "thin-provisioning",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/thin-provisioning/"
  },{
    "title": "sandbox",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/sandbox/"
  },{
    "title": "fio",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/fio/"
  },{
    "title": "aiops",
    "excerpt":"","url": "https://blog.scaleoutsean.com/tags/aiops/"
  },{
    "title": "projects",
    "excerpt":"","url": "https://blog.scaleoutsean.com/categories/projects/"
  },{
    "title": "solidfire",
    "excerpt":"","url": "https://blog.scaleoutsean.com/categories/solidfire/"
  },{
    "title": "random",
    "excerpt":"","url": "https://blog.scaleoutsean.com/categories/random/"
  },{
    "title": "kubernetes",
    "excerpt":"","url": "https://blog.scaleoutsean.com/categories/kubernetes/"
  },{
    "title": "virtualization",
    "excerpt":"","url": "https://blog.scaleoutsean.com/categories/virtualization/"
  },{
    "title": "automation",
    "excerpt":"","url": "https://blog.scaleoutsean.com/categories/automation/"
  },{
    "title": "storage",
    "excerpt":"","url": "https://blog.scaleoutsean.com/categories/storage/"
  },{
    "title": "analytics",
    "excerpt":"","url": "https://blog.scaleoutsean.com/categories/analytics/"
  },{
    "title": "containers",
    "excerpt":"","url": "https://blog.scaleoutsean.com/categories/containers/"
  },{
    "title": "cloud",
    "excerpt":"","url": "https://blog.scaleoutsean.com/categories/cloud/"
  },{
    "title": "meta",
    "excerpt":"","url": "https://blog.scaleoutsean.com/categories/meta/"
  },{
    "title": "openstack",
    "excerpt":"","url": "https://blog.scaleoutsean.com/categories/openstack/"
  },{
    "title": "linux",
    "excerpt":"","url": "https://blog.scaleoutsean.com/categories/linux/"
  },{
    "title": "monitoring",
    "excerpt":"","url": "https://blog.scaleoutsean.com/categories/monitoring/"
  },{
    "title": "backup",
    "excerpt":"","url": "https://blog.scaleoutsean.com/categories/backup/"
  },{
    "title": "ai",
    "excerpt":"","url": "https://blog.scaleoutsean.com/categories/ai/"
  },{
    "title": "netapp hci",
    "excerpt":"","url": "https://blog.scaleoutsean.com/categories/netapp-hci/"
  },{
    "title": "netapp",
    "excerpt":"","url": "https://blog.scaleoutsean.com/categories/netapp/"
  },{
    "title": "hci",
    "excerpt":"","url": "https://blog.scaleoutsean.com/categories/hci/"
  },{
    "title": "performance",
    "excerpt":"","url": "https://blog.scaleoutsean.com/categories/performance/"
  },{
    "title": "e-series",
    "excerpt":"","url": "https://blog.scaleoutsean.com/categories/e-series/"
  },{
    "title": "eseries",
    "excerpt":"","url": "https://blog.scaleoutsean.com/categories/eseries/"
  },{
    "title": "security",
    "excerpt":"","url": "https://blog.scaleoutsean.com/categories/security/"
  },{
    "title": "s3",
    "excerpt":"","url": "https://blog.scaleoutsean.com/categories/s3/"
  },{
    "title": "project",
    "excerpt":"","url": "https://blog.scaleoutsean.com/categories/project/"
  },{
    "title": "hpc",
    "excerpt":"","url": "https://blog.scaleoutsean.com/categories/hpc/"
  },{
    "title": "storagegrid",
    "excerpt":"","url": "https://blog.scaleoutsean.com/categories/storagegrid/"
  },{
    "title": "instaclustr",
    "excerpt":"","url": "https://blog.scaleoutsean.com/categories/instaclustr/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page2/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page3/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page4/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page5/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page6/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page7/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page8/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page9/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page10/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page11/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page12/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page13/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page14/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page15/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page16/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page17/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page18/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page19/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page20/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page21/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page22/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page23/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page24/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page25/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page26/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page27/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page28/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page29/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page30/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page31/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page32/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page33/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page34/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page35/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page36/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page37/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page38/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page39/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page40/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page41/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page42/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page43/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page44/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page45/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page46/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page47/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page48/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page49/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page50/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page51/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page52/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page53/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page54/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page55/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page56/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page57/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page58/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page59/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page60/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page61/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page62/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page63/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page64/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page65/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page66/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page67/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page68/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page69/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page70/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page71/"
  },{
    "title": "Home",
    "excerpt":"","url": "https://blog.scaleoutsean.com/page72/"
  }]
