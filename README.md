# Databricks & Lakehouse Engineering

[Open the course](https://snowwulf96.github.io/databricks-engineering/) · [Learning hub](https://snowwulf96.github.io/data-learning-hub/)

Spark, Delta Lake, Unity Catalog, workflows, deployment bundles, and reliable platform operations.

27 lessons across 9 modules. Each lesson includes a core explanation, a worked example, an exercise, hints, a solution, and a quiz. The course also has a searchable reference, downloads, and browser-local progress.

## Learning path

Useful first: [Python Automation](https://snowwulf96.github.io/python-basics/), [SQL Foundations](https://snowwulf96.github.io/sql-basics/), [Data Engineering](https://snowwulf96.github.io/data-engineering-basics/), [Security & Governance](https://snowwulf96.github.io/security-and-governance/).

| Module | Topic | Lessons | Coverage |
| --- | --- | --- | --- |
| 1 | Workspace, compute, and Spark | 3 | Workspace, compute, and durable storage; DataFrames build plans; actions request results; Partitions are not executors |
| 2 | Delta tables and their guarantees | 3 | A Delta table is more than a folder of files; Schema enforcement, evolution, and MERGE; Time travel is not an independent backup |
| 3 | Medallion contracts | 3 | Bronze preserves source evidence and provenance; Silver needs explicit rejection and duplicate rules; Gold makes a consumer-facing promise |
| 4 | Unity Catalog and identity | 3 | Catalog, schema, table, and volume; Managed and external storage have different lifecycles; Privileges and run identity must be enforced server-side |
| 5 | Incremental ingestion and change events | 3 | Auto Loader and file-discovery state; CDC needs ordering, keys, and delete semantics; Advance progress only through a recovery protocol |
| 6 | Jobs, dependencies, and backfills | 3 | A job DAG expresses dependencies, not just a timetable; Retries need limits and safe task effects; Backfill an explicit logical interval |
| 7 | Versioned delivery and environments | 3 | Bundles and Terraform have different responsibilities; Promote tested code with the intended identity and target; A code rollback is not a data rollback |
| 8 | Plans, layouts, warehouses, and cost | 3 | Use plans and execution evidence; File layout and clustering are workload choices; SQL warehouse cost includes waiting and lifecycle |
| 9 | Streaming, state, and governed recovery | 3 | Event time, watermarks, and bounded state; Recovery guarantees span source, state, sink, and effects; Project: publish a governed, recoverable result |

## Practice environment

Browser exercises run locally in a pinned Pyodide 0.27.7 Python runtime, with SQLite when needed. They do not connect to a production database or cloud account. SQL practice uses SQLite; database-specific syntax and behaviour are labelled. Each run starts with fresh sample data and temporary files.

5 lessons also include explicitly labelled external-tool labs. Those need the named tool or platform and suitable access; they are not executed by the browser or the local curriculum test suite. Cloud labs may incur costs if you choose to run them.

Progress and drafts are saved in this browser only, without an account or cross-device sync. Clearing browser storage clears progress. Download code you want to retain. Do not paste secrets.

## Develop and verify

Use Node.js 22+ and Python 3 with SQLite. There are no npm dependencies.

```sh
npm run dev
npm test
npm run test:python
npm run build
```

The server prints a localhost URL. Serve over HTTP rather than opening index.html directly. GitHub Actions checks the course and deploys main-branch pushes to GitHub Pages.

Content is in curriculum.js. Branding is in course.js. Static output is built into dist/.

## Verification and limits

The recorded run passed 116 execution checks and 8 engine/metadata tests. See [REVIEW.md](REVIEW.md) and [verification.json](verification.json). These checks catch specified mistakes, not every possible incorrect program.

## Primary references

- [Databricks lakehouse concepts](https://learn.microsoft.com/en-us/azure/databricks/lakehouse/)
- [Spark transformations and actions](https://spark.apache.org/docs/latest/rdd-programming-guide.html)
- [Spark shuffle concepts](https://spark.apache.org/docs/latest/rdd-programming-guide.html#shuffle-operations)
- [Delta concurrency guarantees](https://docs.delta.io/concurrency-control/)
- [Delta update and merge](https://docs.delta.io/delta-update/)
- [Delta utilities and retention](https://docs.delta.io/delta-utility/)
- [Lakehouse medallion design](https://learn.microsoft.com/en-us/azure/databricks/lakehouse/medallion)
- [Databricks data quality concepts](https://learn.microsoft.com/en-us/azure/databricks/ldp/expectations)
- [Unity Catalog governance](https://learn.microsoft.com/en-us/azure/databricks/data-governance/unity-catalog/)
- [Managed and external tables](https://learn.microsoft.com/en-us/azure/databricks/tables/)
- [Unity Catalog privileges](https://learn.microsoft.com/en-us/azure/databricks/data-governance/unity-catalog/manage-privileges/privileges)
- [Auto Loader concepts](https://learn.microsoft.com/en-us/azure/databricks/ingestion/cloud-object-storage/auto-loader/)
- [Databricks change data feed](https://learn.microsoft.com/en-us/azure/databricks/delta/delta-change-data-feed)
- [Structured Streaming checkpoints](https://learn.microsoft.com/en-us/azure/databricks/structured-streaming/checkpoints)
- [Lakeflow Jobs concepts](https://learn.microsoft.com/en-us/azure/databricks/jobs/)
- [Databricks job task configuration](https://learn.microsoft.com/en-us/azure/databricks/jobs/configure-task)
- [Job parameters](https://learn.microsoft.com/en-us/azure/databricks/jobs/job-parameters)
- [Declarative Automation Bundles](https://learn.microsoft.com/en-us/azure/databricks/dev-tools/bundles/)
- [Bundle deployment targets](https://learn.microsoft.com/en-us/azure/databricks/dev-tools/bundles/deployment-modes)
- [Databricks delivery practices](https://learn.microsoft.com/en-us/azure/databricks/dev-tools/ci-cd/)
- [Spark SQL performance tuning](https://spark.apache.org/docs/latest/sql-performance-tuning.html)
- [Liquid clustering](https://learn.microsoft.com/en-us/azure/databricks/delta/clustering)
- [SQL warehouse concepts](https://learn.microsoft.com/en-us/azure/databricks/compute/sql-warehouse/)
- [Structured Streaming watermarks](https://spark.apache.org/docs/latest/streaming/apis-on-dataframes-and-datasets.html)
