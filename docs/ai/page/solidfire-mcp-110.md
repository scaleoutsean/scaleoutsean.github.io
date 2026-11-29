# Storage QoS tools in NetApp SolidFire MCP server 1.1.0

Explains what exactly was added, what it is, and how it works

For the few remaining SolidFire users out there, if you are automating infrastructure monitoring or management, my recently released [SolidFire MCP Server](/2026/11/23/keep-going-with-netapp-solidfire-mcp-server.html) is a decent building block:
- Permissive OSS 
- For a storage OS that is *worthy* of automation. I automate SANtricity because I have to, in order to do things I want to (pure praxeology). I automate SolidFire because it should be done, even years after NetApp stopped selling it

All right, so v1.1.0 - already on Github - has some QoS tools. Show-and-tell:

I have several volumes on a SolidFire demo VM, which is a single-node cluster. Not good, but that's what I have. The top one is one I'm using now (`fio` running a small workload in an LXD container on [PVE 9.3 attached to SolidFire](/2026/11/26/promox-93-netapp-solidfire-plugin.html)).

![QoS - all volumes](/assets/images/solidfire-mcp-10-all-volumes-in-qos-consideration.png)

The way my SolidFire plugin works is if QoS policy isn't specified, defaults take place (50/15000/15000 for Min/Max/Burst).

That's too much for a container, especially on a demo VM where the maximum is only 3,000. The rest of the volumes are idle as I don't have enough RAM in my lab.

**High level, cluster analysis**:

- (1) What tools are available
- (2) What's the cluster situation related to QoS policies (cluster IOPS resources, for example)

![QoS tools](/assets/images/solidfire-mcp-07-stdio-qos-tools.png)

This can pinpoint discrepancies between QoS settings and the reality on cluster level.

**QoS policies**:

- (1) What QoS policies are available? Any insane or stupid policies? 
- (2) Anything I should fix or check?

![QoS analysis](/assets/images/solidfire-mcp-08-stdio-qos-tools-analysis.png)

You may have hundreds or thousands of volumes and tens of storage QoS policies. You should fix policies first, and then re-tag volumes, so we look at QoS policies first.

The PVE volume's QoS policy is identified as one that stands out.

**QoS recommendations**: 

- (1) How to fix anything that stands out
- (2) Live analysis for concrete recommendations
 
![QoS recommendations](/assets/images/solidfire-mcp-09-stdio-qos-tools-volume-analysis.png)

That's pretty good, actually! 

I thought I wouldn't be able to get any good examples from this very simple environment, but it works reasonably well. (2) shows how even simple **live** performance analysis can be done without [SFC](https://github.com/scaleoutsean/sfc) which is pretty amazing.

You can see even Normalized IOPS, something that people normally don't check because it's harder to work with them for humans. Not to mention that 90% of technical sellers don't even know about this, so how would you even find about it (unless you dig though the docs and API), which not many do. 

We can also query about volumes for particular tenant, if you want to narrow the scope.
 
## What could have been

SolidFire keeps only current stats and some short history, so it's not possible to give advice on trends or make recommendations on anything but current situation, which simply isn't useful for QoS policy management.

But sampling works fine and hints at the possibilities. 

SolidFire CSI tags volumes with Kubernetes properties. An MCP server could look into Kubernetes workloads that use the DB that uses a volume on SolidFire. 

If I bundled SolidFire MCP server with [SFC](https://github.com/scaleoutsean/sfc) stack, I could create tools that use InfluxDB data and propose decisions with human in the loop (e.g. simple Slack questions (`Change of QoS policy (Bronze->Gold) on pg-durable because reasons. Y/n?`)), or Service Now issues ("Approval required from SolidFire MCP on cluster dc01").

All of that could have been done years ago and because SolidFire, unlike many other arrays not from this decade, is actually suitable for that.

For now, the new QoS tools exist to help users save time spotting obvious problems, but do not make any changes to your system. They're available in `stdio` mode only because that's required for any API access. You don't need admin credentials for read-only access.
