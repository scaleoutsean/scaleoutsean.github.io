# SGII and Parquet for semantic search with StorageGRID

The post shows how S3-based Parquet meets the need of small AI applications

## Introduction

Months ago, I wrote [a post](/2026/08/19/datalake-rag-netapp-storagegrid) about an entirely S3-based RAG and chatbot use case.

The idea was to demonstrate how we don't "need a search engine" or "vector database" for all AI use cases. Static S3-based files already work fine for many use cases.

This post expands on those two posts from last August.

## How it works

We have a bucket with text or multi-media content.

![S3 bucket](/assets/images/storagegrid-sgii-semantic-search-parquet-00-bucket.png)

Bucket contains a mix of text and image content:

```sh
$ mc ls -r pepsi/hdwd-bronze/
[2026-12-07 15:42:02 CST] 1.2MiB STANDARD images/img-01.png
[2026-12-07 15:42:02 CST] 1.6MiB STANDARD images/img-02.png
[2026-12-07 15:42:02 CST] 1.3MiB STANDARD images/img-03.png
[2026-12-07 15:42:03 CST] 1.6MiB STANDARD images/img-04.png
[2026-12-07 15:42:03 CST] 2.1MiB STANDARD images/img-05.png
[2026-12-07 15:42:03 CST] 1.2MiB STANDARD images/img-06.png
[2026-12-07 15:42:00 CST]   179B STANDARD text/txt-01.txt
[2026-12-07 15:42:00 CST]   141B STANDARD text/txt-02.txt
[2026-12-07 15:42:01 CST]   167B STANDARD text/txt-03.txt
[2026-12-07 15:42:01 CST]   158B STANDARD text/txt-04.txt
[2026-12-07 15:42:01 CST]   134B STANDARD text/txt-05.txt
[2026-12-07 15:42:01 CST]   163B STANDARD text/txt-06.txt
```

To create embeddings, we need to know what's in the bucket, and then read the content we want to index, create embeddings and write back to S3.

But, how do we know what's in the bucket? Generally, there are two ways:

- Scan the bucket - good for periodic, curated indexing
- Subscribe to bucket events - good for instant indexing

My approaches:

- SGII - located in my `sg-cosi` repository, SGII uses snapshot-based incremental indexing of StorageGRID buckets
- Kompromise - a Webhook server that receives StorageGRID S3 notifications

So, I can do this either way.

In this case, I used SGII to create a snapshot, and from it incrementally generate a bucket inventory in the Parquet format. For example, I snap `s3://hdwd-bronze`, index `s3://hdwd-bronze-snap` and note that the snapshot is for `s3://hdwd-bronze`. Then I can delete the snapshot bucket.

SGII can outpout directly to S3, so I can store those lists in `s3://sgii/hdwd-bronze/<date>/`, for example. 

To create embeddings, I simply read Parquet tables for the bucket, look for objects that do not have embeddings, and generate them by reading the file and calculating embeddings and writing to a new, application-specific Parquet file which can be in a different location (e.g. co-located with the data, even).

```sh
$ mc ls -r pepsi/hdwd-silver/
[2026-12-07 15:42:13 CST] 102KiB STANDARD embeddings/objects.parquet
```

SGII table schema with embeddings column:

```sh
message sgii_embedding {
  required byte_array bucket (STRING);
  required byte_array raw_key (STRING);
  required byte_array object_path (STRING);
  required byte_array object_key (STRING);
  required byte_array version_id (STRING);
  required byte_array kind (STRING);
  required int64 size;
  required byte_array last_modified (STRING);
  required byte_array etag (STRING);
  required boolean is_latest;
  required byte_array scan_time (STRING);
  required byte_array metadata (STRING);
  required byte_array tags (STRING);
  required group embedding (LIST) {
    repeated group list {
      required float element;
    }
  }
}
```

With that 102 KiB index on S3, my mobile or desktop apps can download the index, or both documents and index, and use the cached version until next update. Or the app could query the Parquet file online. (And don't think this means we need 16 KB per indexed document - we don't!)

For offline work with hundreds or thousands of documents that aren't updated every day, we could download and cache both documents and search index.

In this demo, we read from StorageGRID on-demand:

![S3 search](/assets/images/storagegrid-sgii-semantic-search-parquet-01-search-result.png)

Image file names are non-descriptive and tags don't have the details either. The city image below has the following tags:

- category: places 
- country: usa 
- subject: urban 

Thanks to embeddings in Parquet, we can still find it.

![S3 search for city](/assets/images/storagegrid-sgii-semantic-search-parquet-02-search-result-city.png)

We could create an additional index - lexical - to enable search by tag, but the objective here is the opposite, to demonstrate purely semantic search.

The same index contains embeddings for text documents.

![S3 text document search](/assets/images/storagegrid-sgii-semantic-search-parquet-03-search-result-document-text.png)

Quality of search results is a separate matter. You may want to use separate indexes, different dimensions for text and images, perform chunking on text, use hybrid search, etc. We explored these topics in half a dozen [other](/2026/11/20/sgii-index-storage-grid-inventory-elasticsearch.html) [posts](/2026/10/14/kompromise-instaclustr-opensearch-workflow.html). None of that changes the fact that embeddings are stored on S3, in standard Parquet format.

## Conclusion

What is new isn't that we can perform semantic search on S3-based databases, but rather that we use **standard Parquet files** to store embeddings.

There's no "special client", "special format", or "special API" to understand or develop for.

As I said in the initial demo with S3-based search, this doesn't (yet) work for all use cases, but it is working for more and more.

If, for example, you are a maintenance worker, your mobile app could search pre-cached or embedded Parquet files downloaded from your company's datalake. No need to come up with your own SQLite format or custom extensions. If there's no need to get results within less than 0.5 seconds, we can likely use Parquet.

On top of that, notice that live search from mobile or cloud-based clients accesses Parquet over S3 (HTTPS) with a post-quantum-ready firewall in front of it. There's no new firewall port to open, no API to develop for, no custom format to deal with. The cost of this PQC/mobile/hybrid cloud-ready search database is 102 KB of S3 capacity on StorageGRID. 

If you want to make access even easier to manage, control access with [OpenSharing](/2026/12/01/storagegrid-mcp-opensharing.html) and completely avoid S3 bucket policy management. You get effortless search with OAuth-based access and no S3 management.

Last but not least, SGII, with the ability to create incremental snapshot inventories, makes it possible to create Parquet based indexes for very large buckets, and from them, create smaller, curated subsets with embeddings (recently only, last version only, public only, etc.) for various use cases.

## Appendix A: Demo video

- [Vector search with SGII and StorageGRID-based Parquet files](https://rumble.com/v7jipxg-parquet-based-vector-search-with-sgii-and-storagegrid.html) - 1m36s
