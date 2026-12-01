# OpenSharing enhances security of MCP with on-premises Object Stores

Why Opensharing helps when MCP handles StorageGRID-related queries

My [previous post](/2026/11/29/storagegrid-archive-cloud-pools-opensharing.html) showed how OpenSharing solves several problems people create when they use Cloud Storage Pools to solve other problems.

Here's another thing I just realized:

![StorageGRID CSP vs OpenSharing](/assets/images/opensharing-mcp-00-diagram.png)

Without OpenSharing, the client - and MCP server - normally need access to S3 keys when the MCP server helps with something that requires access to data, i.e. the S3 API.

With OpenSharing - even if the MCP in running the public cloud - pre-signed links from may be *seen* by MCP server, but they can be dispensed to be valid only on LAN (`https://s3.lan/bucket/...`). 

The diagram doesn't show all security features - most notably [Traffic Classification Policies](https://docs.netapp.com/us-en/storagegrid-121/admin/managing-traffic-classification-policies.html#matching-rules) - so in reality this approach is even better than it looks.

*Unlike* storage-embedded OpenSharing service (which StorageGRID 12.1 does not have in any case), *external* OpenSharing servers can run anywhere you want them. They require just inexpensive containers, and you can have 500 of them for 500 agents if that's what you need to optimize access. Additionally, bucket policies can be used to restrict access based on client IP addresses.

And yes:

- I've been running an experimental public MCP server for [StorageGRID v12.1 documentation](/2026/11/04/ragdoll-serenedb-storagegrid.html#appendix-a-ai-chat-examples). But, it doesn't require access to StorageGRID.
- There's no official [OpenSharing server for StorageGRID](https://github.com/scaleoutsean/opensharing-server). ̄\_ (ツ)_/ ̄ 
- I have been experimenting with MCP servers for several StorageGRID use cases where access to data on StorageGRID *is* required. OpenSharing looks like a nice enhancement for that use case.

I had no idea about DeltaSharing (or OpenSharing) prior to the OpenSharing announcement, but I knew it was going to be great the moment I read the announcement. And I implemented my own soon after that. 

In the [hybrid use case example](/2026/11/09/sgii-for-agentic-hybrid-cloud-use-cases.html#hybrid-cloud-workflow-with-sgii-and-sg-cosi) we also used tighter access policies, but in this use case there's no access from cloud-based MCP server (unless you want it).

## In other news

- E-Series Performance Analyzer v4.2.0 has been released. A few more dashboard bugs have been fixed. Victoria Logs is [optional and included in Docker Compose stack](/2026/11/25/epa-optional-victoria-logs.html).
- SANtricity PowerShell module v0.4.0 was expanded with "create" snapshot cmdlets for stand-alone and consistency group (CG) snapshots. Also, a cmdlet that creates Flash Cache was added. (I don't care about it, it's very rarely needed, but the process of setting it up is annoying, so `New-` was added to existing `Get-`). There are very few downloads (by humans), which is fine - I don't care about that as I myself am a user and on top of that it's not a lot of maintenance since nobody reports any bugs. But this reminds me...
- ... that I've been making good progress with StorageGRID module for Powershell 7, too. I have no plans to release it because it appears the appetite for "unofficial" tools among NetApp customers is low, which makes my life easier.
 
![StorageGRID PowerShell Module](/assets/images/storagegrid-powershell-00-module.png)

I've added some ILM-related cmdlets and reports. That's probably one of the worst parts of managing StorageGRID, and this makes it easier.

![StorageGRID PowerShell Module](/assets/images/storagegrid-powershell-01-ilm.png)

Even for just viewing what's going on, this is a god-send! Consider creating one for yourself (in any language) if you manage ILM or "ILM affects you". The other one I added was metadata lookups, to avoid having to use Swagger.
