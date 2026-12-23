// Plain-language prerequisite explanations and primary reading links.
export const concepts = [
  {
    "id": "workspaces-compute-storage-and-sql-warehouses",
    "title": "Workspaces, compute, storage, and SQL warehouses",
    "pattern": "workspace|compute|storage|warehouse",
    "explanation": "A workspace organises platform access and development objects. Compute runs code; storage keeps data under its supported persistence and ownership rules. A SQL warehouse is compute for SQL workloads, not a separate name for all stored business data. These layers have different permissions, costs, and lifecycles.",
    "example": "Stopping suitable compute does not mean deleting a properly stored table; keeping a notebook does not itself preserve all underlying data.",
    "reading": "https://learn.microsoft.com/en-us/azure/databricks/workspace/"
  },
  {
    "id": "spark-dataframes-lazy-plans-and-actions",
    "title": "Spark, DataFrames, lazy plans, and actions",
    "pattern": "Spark|DataFrame|lazy|action|plan",
    "explanation": "Spark is a distributed data processing engine. A DataFrame describes rows and named columns together with a plan for processing them. Many transformations build that plan lazily; an action requests a result or effect. The optimiser can change how a plan is performed while preserving supported semantics.",
    "example": "Filtering a DataFrame builds a transformation. An action such as count asks the engine to execute work to obtain the result.",
    "reading": "https://spark.apache.org/docs/latest/sql-programming-guide.html"
  },
  {
    "id": "partitions-executors-and-shuffles",
    "title": "Partitions, executors, and shuffles",
    "pattern": "partition|executor|shuffle",
    "explanation": "A processing partition is one part of distributed data worked on by tasks. An executor is a process that runs tasks. A shuffle redistributes records between partitions, often for joins or grouping. Partition count is not the same thing as executor count.",
    "example": "Many rows sharing one join key can create an uneven large partition even when the cluster has several executors.",
    "reading": "https://spark.apache.org/docs/latest/cluster-overview.html"
  },
  {
    "id": "delta-tables-transaction-logs-and-acid",
    "title": "Delta tables, transaction logs, and ACID",
    "pattern": "Delta|transaction.log|ACID",
    "explanation": "A Delta table combines data files with a transaction log that defines table versions and changes. ACID describes transaction guarantees: atomicity, consistency under enforced rules, isolation, and durability under the platform’s supported contract. A folder of Parquet files alone is not the whole Delta table.",
    "example": "Copying only some data files without the required table metadata is not automatically a valid recoverable copy of the table.",
    "reading": "https://docs.delta.io/latest/delta-intro.html"
  },
  {
    "id": "schema-enforcement-evolution-and-merge",
    "title": "Schema enforcement, evolution, and MERGE",
    "pattern": "schema|evolution|MERGE|upsert",
    "explanation": "Schema enforcement checks writes against supported table structure rules. Schema evolution deliberately changes that structure under configured capabilities. MERGE applies matched and unmatched actions using a specified relationship. It needs an explicit policy for duplicate source keys, ordering, and business meaning.",
    "example": "A new field being accepted does not prove its values are valid. Two conflicting changes for one key need a rule before merging.",
    "reading": "https://docs.delta.io/latest/delta-update.html"
  },
  {
    "id": "history-time-travel-vacuum-and-backups",
    "title": "History, time travel, VACUUM, and backups",
    "pattern": "history|time.travel|VACUUM|retention|backup",
    "explanation": "Time travel reads an older table version when its required log and data files are still available. VACUUM can remove files outside supported retention. History metadata is not proof that those files remain. An independent backup/recovery design addresses the required failures beyond retained table history.",
    "example": "An old version number can remain visible while its required data files have been removed. A shallow clone can still depend on source files.",
    "reading": "https://docs.delta.io/latest/delta-utility.html"
  },
  {
    "id": "medallion-layers-contracts-and-quarantine",
    "title": "Medallion layers, contracts, and quarantine",
    "pattern": "bronze|silver|gold|medallion|contract|quarantine",
    "explanation": "Medallion layers organise processing purpose: bronze preserves source evidence, silver establishes trusted records, and gold serves agreed business models. A contract states required meaning and quality. Quarantine preserves rejected data and reasons instead of silently dropping evidence.",
    "example": "A gold table is not automatically correct because its name begins with gold; its grain, measures, freshness, and validation still need evidence.",
    "reading": "https://learn.microsoft.com/en-us/azure/databricks/lakehouse/medallion"
  },
  {
    "id": "unity-catalog-namespaces-and-grants",
    "title": "Unity Catalog namespaces and grants",
    "pattern": "Unity.Catalog|catalog|schema|grant|privilege|identity",
    "explanation": "Unity Catalog governs supported data and AI objects. A catalog contains schemas, and a schema groups objects such as tables or volumes. Grants assign supported privileges to identities. The identity actually running a job must have the necessary server-enforced access.",
    "example": "A three-part table name such as catalog.schema.table identifies its namespace. A browser filter cannot substitute for server-side permissions.",
    "reading": "https://learn.microsoft.com/en-us/azure/databricks/data-governance/unity-catalog/"
  },
  {
    "id": "managed-tables-external-tables-and-volumes",
    "title": "Managed tables, external tables, and volumes",
    "pattern": "managed|external|volume|lifecycle",
    "explanation": "Managed and external objects differ in which parts of their storage lifecycle the platform manages. A volume provides governed access to files under supported ownership rules; it is not simply another name for a table. Dropping metadata and deleting underlying files can have different effects.",
    "example": "Confirm the object type and current documented lifecycle before dropping anything; do not infer file retention merely from whether a name says external.",
    "reading": "https://learn.microsoft.com/en-us/azure/databricks/tables/managed"
  },
  {
    "id": "auto-loader-incremental-ingestion-and-file-discovery",
    "title": "Auto Loader, incremental ingestion, and file discovery",
    "pattern": "Auto.Loader|file.discovery|incremental|ingest",
    "explanation": "Auto Loader incrementally discovers and ingests files under a configured source and checkpoint design. Incremental processing handles new work since a defined progress boundary. Discovery state alone is not a complete guarantee that a business record was correctly published exactly once.",
    "example": "The ingestion design still needs schema policy, duplicate handling, recovery, and a defined relationship between progress and committed output.",
    "reading": "https://learn.microsoft.com/en-us/azure/databricks/ingestion/cloud-object-storage/auto-loader/"
  },
  {
    "id": "cdc-sequence-and-delete-semantics",
    "title": "CDC, sequence, and delete semantics",
    "pattern": "CDC|change.event|sequence|delete",
    "explanation": "CDC means change data capture: representing inserts, updates, and deletions from a source. A sequence determines the intended order of changes. Delete semantics state how a deletion affects current state, history, and consumers; a missing field is not necessarily a delete event.",
    "example": "If an older update arrives after a deletion, blindly applying arrival order can incorrectly recreate a deleted entity.",
    "reading": "https://learn.microsoft.com/en-us/azure/databricks/delta/delta-change-data-feed"
  },
  {
    "id": "checkpoints-commits-and-recovery-protocols",
    "title": "Checkpoints, commits, and recovery protocols",
    "pattern": "checkpoint|commit|recovery.protocol",
    "explanation": "A checkpoint records processing state and progress for recovery. A commit makes an output change accepted under a storage system’s rules. A recovery protocol coordinates these so a crash between stages does not silently skip or duplicate business effects.",
    "example": "Do not advance a saved source position beyond a batch that failed to commit its destination output.",
    "reading": "https://spark.apache.org/docs/latest/streaming/index.html"
  },
  {
    "id": "jobs-dags-retries-and-backfills",
    "title": "Jobs, DAGs, retries, and backfills",
    "pattern": "job|DAG|dependenc|retri|backfill|interval",
    "explanation": "A job coordinates tasks. A DAG, directed acyclic graph, expresses dependencies without cycles. A retry repeats a failed task attempt; a backfill deliberately processes an earlier logical interval. Both need defined repeat-effect and input policies.",
    "example": "Rebuilding Monday’s data on Friday must still select Monday’s interval, rather than silently using the wall-clock execution day.",
    "reading": "https://learn.microsoft.com/en-us/azure/databricks/jobs/"
  },
  {
    "id": "bundles-environments-promotion-and-provenance",
    "title": "Bundles, environments, promotion, and provenance",
    "pattern": "bundle|Terraform|environment|promotion|provenance|release",
    "explanation": "Declarative Automation Bundles package supported Databricks project configuration and deployment workflows; older material calls them Databricks Asset Bundles. An environment supplies a target’s identity, resources, and settings. Promotion advances verified content, and provenance records which content and inputs were used.",
    "example": "A code rollback changes deployed code; it does not automatically reverse table writes or external effects from an earlier run.",
    "reading": "https://learn.microsoft.com/en-us/azure/databricks/dev-tools/bundles/"
  },
  {
    "id": "file-layout-clustering-skew-and-performance-evidence",
    "title": "File layout, clustering, skew, and performance evidence",
    "pattern": "file|cluster|layout|skew|performance|optim",
    "explanation": "File layout affects which data an engine must read and manage. Clustering arranges data for relevant access patterns under supported features. Skew means work is unevenly distributed. Plans, runtime measurements, and costs together explain a workload better than one label or elapsed time.",
    "example": "Thousands of tiny files can add overhead; blindly forcing one huge file can instead reduce parallelism. Measure the actual workload.",
    "reading": "https://learn.microsoft.com/en-us/azure/databricks/optimizations/"
  },
  {
    "id": "streaming-event-time-watermarks-and-state",
    "title": "Streaming, event time, watermarks, and state",
    "pattern": "stream|event.time|watermark|state|late",
    "explanation": "Streaming processes ongoing arrivals. Event time is when an event happened, rather than when it was processed. A watermark helps supported stateful operations reason about late data and state cleanup. Its exact dropping and finalisation behaviour depends on the operator, output mode, and runtime contract.",
    "example": "A late record is not simply any row older than the current clock time. Define its event-time relationship and the operation’s supported late-data policy.",
    "reading": "https://spark.apache.org/docs/latest/streaming/index.html"
  },
  {
    "id": "exactly-once-claims-and-external-effects",
    "title": "Exactly-once claims and external effects",
    "pattern": "exactly.once|guarantee|sink|effect|capstone|cost",
    "explanation": "An end-to-end processing guarantee depends on source replay, checkpoint state, destination commits, and any custom side effects. A sink is a destination for results. A guaranteed table commit does not automatically make an unrelated API call or email exactly once. Cost and recovery claims need the same complete boundary.",
    "example": "A restarted task may avoid duplicate table output under its supported sink contract while still repeating an external notification unless that notification has its own safe repetition design.",
    "reading": "https://learn.microsoft.com/en-us/azure/databricks/structured-streaming/"
  }
];
