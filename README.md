# Databricks & Lakehouse Engineering

[Open the course](https://snowwulf96.github.io/databricks-engineering/) · [Learning hub](https://snowwulf96.github.io/data-learning-hub/)

Spark, Delta Lake, Unity Catalog, workflows, deployment bundles, and reliable platform operations.

27 focused lessons in 9 modules, with 17 linked concept guides. Each guide uses a course example and links to primary documentation. Lessons keep definitions optional rather than inserting a glossary wall into the exercise. Related commands and methods are grouped around useful tasks.

Practice includes runnable examples, challenges, hints, solutions, and a quick concept question. Progress stays in this browser only; there is no account or cross-device sync.

## Learning path

Useful first: [Python Automation](https://snowwulf96.github.io/python-basics/), [SQL Foundations](https://snowwulf96.github.io/sql-basics/), [Data Engineering](https://snowwulf96.github.io/data-engineering-basics/), [Security & Governance](https://snowwulf96.github.io/security-and-governance/).

| Module | Topic | Lessons |
| --- | --- | --- |
| 1 | Workspace, compute, and Spark | Workspace, compute, and durable storage; DataFrames build plans; actions request results; Partitions are not executors |
| 2 | Delta tables and their guarantees | A Delta table is more than a folder of files; Schema enforcement, evolution, and MERGE; Time travel is not an independent backup |
| 3 | Medallion contracts | Bronze preserves source evidence and provenance; Silver needs explicit rejection and duplicate rules; Gold makes a consumer-facing promise |
| 4 | Unity Catalog and identity | Catalog, schema, table, and volume; Managed and external storage have different lifecycles; Privileges and run identity must be enforced server-side |
| 5 | Incremental ingestion and change events | Auto Loader and file-discovery state; CDC needs ordering, keys, and delete semantics; Advance progress only through a recovery protocol |
| 6 | Jobs, dependencies, and backfills | A job DAG expresses dependencies, not just a timetable; Retries need limits and safe task effects; Backfill an explicit logical interval |
| 7 | Versioned delivery and environments | Bundles and Terraform have different responsibilities; Promote tested code with the intended identity and target; A code rollback is not a data rollback |
| 8 | Plans, layouts, warehouses, and cost | Use plans and execution evidence; File layout and clustering are workload choices; SQL warehouse cost includes waiting and lifecycle |
| 9 | Streaming, state, and governed recovery | Event time, watermarks, and bounded state; Recovery guarantees span source, state, sink, and effects; Project: publish a governed, recoverable result |

## Practice environment

Python and SQLite exercises run in pinned Pyodide 0.27.7 with fresh sample data. Vendor-specific syntax and platform labs are labelled. Browser models do not run DAX/M, Spark, Terraform, Kubernetes, Argo, or cloud administration.

5 lessons have optional external labs with their required tools and permissions stated. AD, Microsoft 365, Power BI, cloud, and other vendor services were not provisioned or changed by this course. Some portable Bash/CMD/Git examples were separately run in isolated practice folders; the central release report records that exact scope.

## Develop and check

Use Node.js 22+ and Python 3 with SQLite. No npm dependencies are required.

```sh
npm run dev
npm test
npm run test:python
npm run build
```

The build writes dist/. GitHub Actions checks and publishes main-branch updates to Pages. Use HTTP localhost, rather than opening index.html as a file. Lessons are in curriculum.js and any imported lesson files; linked guide content is in concepts.js.

## Recorded verification

11 engine/metadata tests and 116 execution checks passed. These establish the specified contracts, not correctness of arbitrary submissions or production configuration. See [REVIEW.md](REVIEW.md), [verification.json](verification.json), and the [central coverage review](https://github.com/SnowWulf96/data-learning-hub/blob/main/COVERAGE.md).
