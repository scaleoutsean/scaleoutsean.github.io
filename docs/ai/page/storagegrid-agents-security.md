# StorageGRID security with AI clients

What's missing, what exists, what works

When it comes to running AI workloads with StorageGRID, you may not find much information upstream, but you can get some here.

![StorageGRID and AI - diagram](/assets/images/storagegrid-agentic-security-00.png)

The worst thing you can do is to stay where you are ("You are here") and just let agents join the party.

Here are some precautions you can take today.

- (1) You can collect and analyze audit logs with SGAC, especially for buckets or prefixes involved in agentic access. The same repo has a recipe for live log collection.
- (2) You can use a SGAC log viewer with canned reports - see [this post](/2026/12/06/sgac-mcp-server-siem-support-storagegrid) - to get a high-level overview of what's going on in your environment (even if it's just checking which IP addresses are involved in accessing certain prefixes). If you ingest live logs, you probably have a SIEM system already in place.
- (3) If you use my `sg-cosi` driver - as opposed to NetApp Trident COSI - you can create read-only bucket snapshots and use them from *anywhere* (not just Kubernetes). The same repo has SGII, a utility for incremental inventory building. These can be used to make AI workflows more secure, as explained [here](/2026/11/09/sgii-for-agentic-hybrid-cloud-use-cases.html). If you use Trident COSI, no other COSI driver is supported in the same Kubernetes cluster; while that makes perfect sense, Trident COSI users have to implement own SGII-like utility and snapshot-based COSI leases are out of question by definition as long as it's not Trident COSI that provides them
- (4) SGII is what lets you clone buckets and "hide" most of the stuff you don't want exposed (by applying custom bucket policies - see the image below). 
- (5) Then there's OpenSharing. Not from NetApp, but in general. As explained [here](/2026/12/01/storagegrid-mcp-opensharing.html) and elsewhere, it's very beneficial because it moves access and authorization from "storage admins" and to the places where they're supposed to be managed. I have my own implementation. As of now, StorageGRID doesn't, so you need to build your own or play with my OpenSharing server implementation.
- (6) Traffic classification policies can help you monitor and throttle traffic by tenant, bucket (or bucket regex), CIDR or load balancer endpoint, even within the same tenant. But it is only to a degree - they don't allow or deny access; use bucket or group policies (for example with `aws:SourceIp`) for that and remember that NAT-ed clients will all look like they're connecting from the same source IP address (which means that, if you're not careful, you could disconnect hundreds of legitimate clients.)

This list is not complete. 

Agents can also share obtained data in a peer-to-peer fashion, so you may run them in sandboxes. That probably won't be S3-related, but could be (that is, you could allow access to the agent-only S3 API endpoint, but not to the Internet, and you could also automate that from COSI if you need to). 

Then there's the matter of agent identities, P2P logs related to the exchange of S3 data, and more. Not all of this concerns storage administrators, but they may need visibility into this because such transfers won't even register in StorageGRID access logs.

Out of first six items, I had to build five myself. I'm working on items "7" and "8".

### S3 vs NAS

I hear people discuss how NAS behaves in these situations and how it's "different" from S3 because it manages files.

I don't think NAS plays, or should play, a role here. Only "files" matter (they may be called "objects", until they're copied elsewhere). Files can and will be stored not just in NAS, but in memory, in sandboxes, and passed between agents.

The idea that StorageGRID or NAS admins should somehow "manage" anything involving agents by fiddling with storage settings is absurd!

![NAS and SG admin vs. Agents](/assets/images/storagegrid-agentic-security-01-nas-fiddling.jpeg)

Authentication and authorization will be managed externally, the way OpenSharing does it. Auditing will also stay outside, because there's no reason to copy these logs to originating S3 or NAS "for consolidation", just like DBAs don't share PostgreSQL WAL logs with the NFS server admin.

S3 can delegate control to tenants via an API (tenants can Put policy files), but even that is not going to work and OpenSharing effectively ended this approach as a tool for dynamic access control.

No one should touch that stuff except on Day 1 (when AssumeRole user and policy is created for OpenSharing). The rest is supposed to happen elsewhere.

Eventually, all those agentic audit logs will be consolidated somewhere and land on StorageGRID or other S3 (not on NAS), but minding what's in them won't be StoragGRID or NAS administrator's business.

## Would you like to know more?

For more on security in StorageGRID environments with agentic use cases, please contact your NetApp representative.

## Appendix A: SGII in action

![SGII for AI security](/assets/images/sgii-hybrid-cloud-workflow-00-workflow.png)
