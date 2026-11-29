# StorageGRID archiving - how it started vs how it's going

S3 archives - from archive nodes to Cloud Storage Pools to.. maybe OpenSharing?

## How it started

> Optionally, each of your StorageGRID system's data center sites can be deployed with an Archive Node, which allows you to connect to a targeted external archival storage system, such as Tivoli Storage Manager (TSM). - [source](https://docs.netapp.com/us-en/storagegrid-115/admin/managing-archive-nodes.html)

So, StorageGRID admin creates an "archive node" role where Tivoli client is deployed and moves data to/from Tivoli's archive.

That's how it was.

## How it's going

Cloud Storage Pools replaced archive nodes. There was an overlap of half a decade if not more, and the archive node role got eventually retired.

Where we used to have ILM rules that make that archived copy - sole, or "one of" - to an archive node (1) and Tivoli client took care of the rest, now that archive copy is created by an S3 or other client (in (2)) working on objects placed into a virtual storage pool and deal with one of the supported pool backends.

![StorageGRID Archive vs. CSP](/assets/images/storagegrid-archiving-01-archive-and-csp.png)

Cloud Storage Pool (CSP) is not very different from archive nodes. One less obvious improvement is data isn't copied to a cloud storage pool node; it's just a tag that serves to link an object entry to a StorageGRID CSP configuration (access keys, bucket, path, API endpoint).

But you still have no way to properly access your archives if your grid fails. And you still can't access your archive directly, which is a different point (because even when your grid is up, it may not have enough bandwidth to serve both live and archive data).

Many tape archiving applications added their own S3 gateway (with some persistent disk cache, usually), so now clients can work the way CSP works and there's a buffer in front of that same tape library. StorageGRID archive nodes used to be that "persistent tape buffer/cache" and now the tape guys have their own. And you can still use CSP to archive objects to tape libraries hidden behind the tape guys' S3 gateways (PoINT S3 Gateway, BlackPearl Object Gateway, and others).

It's better than it was.

## How it's not yet going

If you're in a multi-decade autopilot mode and "more of the same" gets you where you want to be, fine.

For some, that is not enough. Here's what you can do today and for free.

- (1) Use StorageGRID snapshots to create incremental read-only copies of your buckets that can be easily diff-synced to any destination. By "any", I mean "not just those that CSP supports".
- (2) Virtualize your S3 services with OpenSharing.

![StorageGRID CSP vs OpenSharing](/assets/images/storagegrid-archiving-02-opensharing-vs-csp.png)

Six weeks from now (meaning, in early 2027), in order to move that 2026 data to AWS Standard-IA or other destination, you need a minute long window of "read-only" access before you can re-point `data-2026` at a prefix ("path") in the archive bucket. That read-only window needs to last only long enough for the last diff-sync in SGII or other tool you use.

What is not very obvious from this diagram is that archive data access (blue/cold path) is not just "logical"; datalake uses S3 client to directly access each object store. If your archive datastore is fast, your archive access will be fast. And you can run some of your datalake nodes *close* to that archive bucket, too.

My OpenSharing server implementation and SGII demonstrate the concept.

This (tables in buckets, with datalake clients) is a more difficult scenario compared to the simpler OpenSharing volume shares, but [even that is not a problem](/2026/09/08/opensharing-data-mobility-netapp-eseries-storagegrid.html#appendix-a-datalake-table-migration) and you can do that part without SGII.
