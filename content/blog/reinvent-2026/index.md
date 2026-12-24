---
title: "AWS re:Invent 2026: Releases, Notes, and Takeaways"
date: 2026-12-05
description: "My notes from the AWS re:Invent 2026 livestream and org notes, covering new releases, session notes, and key takeaways."
tags: ["aws", "reinvent", "conference", "events", "artificial-intelligence", "machine-learning"]
categories: ["Engineering"]
---
<style>
  /* Post-only table headers: soft, warm AWS-style orange */
  .content th { background-color: #f7b267; color: #342f28; border-color: #e39a4c; }
  :root.dark .content th { background-color: #a85d12; color: #fff7ed; border-color: #c2701c; }
</style>
Blocker: Cost
- Inference is hard to move, and AI spend is hard to control
- Key launches: Amazon Ergo, Bedrock Gateway, Smart Routing, AgentCore cost visibility, AWS Quick, Kiro Crew

Blocker: Accuracy
- Agents give wrong answers without business context
- Key launches: AWS Context, Athena powered by DuckDB

Blocker: Trust
- Agents can't act with real authority safely
- Key launches: AWS Continuum, IAM for agents + Greenlight, AWS Assurance

## A leader's guide to predicting and proving AI value
### AI Cost

| Visible | Not as visible |
|---------|----------------|
| model usage | data readiness |
| AI infrastructure | integration |
| people | security and compliance |
| | change management |

### AI Levers

| Personal | Org |
|----------|-----|
| right-size the model | batch inference |
| ask for concise outputs | distill/fine-tune |
| retrieve, don't stuff | cap agent loops |
| metaprompt and plan first | route and cache |
| structured outputs | match reasoning effort |
| reuse tested prompts | evaluation gates |
| watch your own usage | capacity model |
| start fresh sessions | chargeback and stop criteria (per-agent budgets, stop rules set before launch) |
| | commercial terms |
| | budgets and alerts |
| | cost per outcome |

## What AI can't automate
- Working with the human side of it
- Immersive experiences as a human via the _emotional connection_ for relatability
- e.g. insurance company (goal: to sell insurance)
    - Build systems to help you for your _goal_
- Do not get lost in the weeds, and do not lose sight of the big picture (e.g. when big data arose and people started putting their data in Hadoop when sometimes a simple bash script could do the job on a small machine)

## A leader's guide to modernizing systems for AI, with AI
- Things to consider:
    - how well the code is understood
    - extent of business pressure to change
- Modernization triage matrix:
    ![Modernization Matrix](images/mod-matrix.png)
    - Most value unlocked from unlocking one slice at a time (e.g. one microservice) by working backwards from customer needs

| What agents need from your systems | Legacy |
|------------------------------------|--------|
| API-first interfaces | functions exposed only via a UI |
| observability | black box |
| identity and trust | authentication and authorization usually hard-coded or session-based |
| discoverability | no registry, no machine-readable docs |
| externalized business rules | rules embedded in code |
| governance and policy | did not exist when built |
- Barriers to entry:
    - nobody knows how the code works
    - nobody can prove it matches
    - discovery time kills the business use case

## Beyond capability: designing AI for an era of privacy and trust
- Check for how AI can behave unexpectedly and make it as deterministic and predictable as possible
- Think through trade-offs and intended behaviors
- Transparency from consumer and org
- Citing sources
- Differential privacy measured as an {{< def term="epsilon" >}}a number that measures the maximum privacy loss—or how much a single person's data can change an AI model or query result. Think of it as a privacy budget: a smaller epsilon means stronger privacy (more random noise, less memorization of individuals), while a larger epsilon means weaker privacy and higher accuracy.{{< /def >}}
- Govern based on values (certain data we won't create inference profiles from, etc.)
- Decide your data, values/principles of company
- Capturing the value

## A leader's guide to advanced team models in an agentic world
- Agent runs behind an _owner_
- Good to have a containing structure of ~40 people, and one person on-call (then can have secondary, tertiary on-call, etc.)
- Need judgement + structure + _mechanism_
- Specify work, delegate to agent, then verify/test and ship
- Find gaps in identity
    - data discovery (zero-ETL on AWS)
        - finding the right data - asset inventory, lineage, metadata enrichment
        - give Catalog federation (can work with every AWS service, Glue gets data from our catalog)
- Scaling governance
    - protected data scanners
    - codified and standardized policies
    - automated data access approvals (>50% decided in seconds)
- Crawled context (README files in catalog so agents can find and use for queries)
- Curated context (agent COST.MD --> catalog)
- Knowledge base
- Make every database agent-ready the moment the app ships
- Catalog, shared definitions, identity propagation

## <mark> Developer Keynote</mark>
- 

## CEO Keynote
![Agent Platform](images/agentplatform.png)
- Need capacity for scale and resilient security
- AWS Nitro has {{< def term="ZOA" >}}Zero Operator Access{{< /def >}}, so even Amazon employees cannot access your data
    - AWS Nitro Sandboxes bring hardware isolation to pod (ECS/EKS) level
- Why NVIDIA on AWS?
    - enhanced security with AWS Nitro
    - highly consistent performance with Elastic Fabric Adapter (EFA)
    - proximiy of workloads and data storage
    - P7 Vera Rubin and P7 Rubin UltraServers available
- DuckLabs
    - DuckDB Scales - consistent data query language and open-source
    - Amazon Athena powered by DuckDB
    - Graviton in AWS Glue (few-second provisioning in Amazon Redshift Serverless)
- Ideal data foundation for agents
    - simplified querying
    - speed
    - efficiency
    - data understanding
- AWS Context - shared business knowledge for agents at scale
    - context is shared (semantic layer, business terms, etc.) and linked to valid join keys, trusted queries, definitions, etc.
    - context graph
    - shared learning
    - free context graph creation, storage, and agent units for AWS customers
    - works with Amazon Aurora, DynamoDB, Athena, Redshift, S3 Tables
    - data sources: Amazon SageMaker, MSK Clusters & Topics, Kinesis Data Streams, Glue Streaming Schema Registry, Data Firehose
    - third-party catalogs: Snowflake, Databricks
    - features:
        - ontologies
        - feedback loop
        - context agent
    - supercharges agentic software development
        - will support code repositories in 2027
- Inference
    ![Bedrock Inference](images/bedrockinference.png)
- Amazon Ergo - fast, cost-effective frontier model for software engineering and agentic workflows
    - runs on Trainium3 on Amazon Bedrock
    - \>400 {{< def term="OTPS" >}}Output Tokens Per Second{{< /def >}}
    - $1/{{< def term="M" >}}Million{{< /def >}} input tokens
    - $3/M output tokens
    - vs. Opus 5.5: 3.5x faster, 1/10<sup>th</sup> the cost
    - customizable open weights model
        - on Hugging Face
        - optimized for vLLM and SGLang
- "Frontier" = intelligence + cost + speed
    - model: Amazon Ergo (disciplined science and engineering)
    - software: Neuron + inference stack (inference optimized for Trainium3)
    - hardware: Trainium3 (purpose-built AI acceleration)
- Prefill and decode
    ![Prefill and decode](images/prefill-decode.png)
    - prefill is compute-bound, decode is memory-bound
    - SRAM (Static Random Access Memory) - on-chip memory
    - HBM (High Bandwidth Memory)
- Trainium3SR with SRAM-based chips to offload decode phase of inference workload
    - specialized AI chip and system for inference
    - fully integrated stack for {{< def term="disaggregated" >}}prefill and decode on separate hardware pools{{< /def >}} inference
    - Ergo Turbo Mode (2200 output tokens per second) on Trainium3SR in Amazon Bedrock
- Bedrock Gateway - govern all AI requests centrally
    ![Bedrock Gateway](images/bedrockgateway.png)
    - track users, control models, enforce budgets
    - connects to identity provider (IAM, Okta, etc)
    - tie every request to a user or application identity
    - control who can use which model
    - manage spend across every user and group with an enforceable budget
- Bedrock AgentCore - build, deploy, and operate highly capable agents, securely, at scale
    - for trusting to run your agent autonomously
    - SCOPE
        - provide each workload, including AI agents and sub-agents, its own verifiable identity with credentials that work across AWS and multi-cloud environments
    - KNOW
        - automated reasoning - understanding and analyzing systems with mathematical logic (e.g. IAM Access Analyzer, S3 Block Public Access, VPC Reachability Analyzer, VPC Network Access Analyzer, Verified Permissions - Cedar, AWS Nitro - Isolation Engine)
    - BOUND
        - LLMs + Automated Reasoning = controlled agents?
        - AWS Greenlight - automated reasoning service that keeps agents in bounds and on task
            - define and drove the rules, then it recommends the right set of additional rules
            - reconcile rule interactions
            - enforcing rules (e.g. attach to gateway, sandbox, Strands box)
            - improves rules over time
    - OBSERVE
        - Amazon CloudWatch Omni - any framework, tracks observability metrics like latency, agent reasoning calls, etc.
        - AWS Assurance - stay audit-ready with AI-powered continuous monitoring
            - reduce audit prep - map evidence to 15+ frameworks or custom ones
            - gain full AWS environment visibility - scan 600+ resource types continuously
            - monitor AI agents - surface compliance drift in agents built on AgentCore
- Agents from AWS: Amazon Quick, Connect, Transform, Kiro, Continuum
    - Quick now has native support for docs, sheets, and slides
- AWS Continuum - autonomous security at machine speed
    - built with most advanced models
    - combines AWS security signals and insights with your org's unique context
    - reduces signal-to-noise ratio
        - finds out what is exploitable before flagging and by putting in a sandbox to test
    - {{< def term="shift-left" >}}practice of integrating security testing, controls, and threat modeling into the earliest stages of the software development lifecycle (SDLC)—such as planning, design, coding, and building—rather than waiting until deployment or production approach{{< /def >}} and catch code vulnerabilities, then creates a mergeable PR to remediate
- AWS Continuum for software supply chain
    - securing your open-source code
    - block malicious open source packages before they install
    - can be as a used as a proxy for applications, plugin for IDEs, etc.
- AWS Continuum for agents
    - getting the right security around _every agent_
    - discover AI agents running across your clouds, including shadow agents
- AWS Continuum for threats
    - detect, investigate and respond to active threats
    - Runs pentests continuously to surface fixes

## How AI agents are changing the way engineering teams work
- Main prediction/takeaway is that developers will be tasked with building agentic systems into their projects


## <mark> Automate Investigations to Resolve Application Failures with AWS DevOps Agent</mark>

## <mark> A leader's guide to moving from AI investment gridlock to acceleration</mark>

## Data and AI Keynote
### Data
- Aurora is agent-ready
- Database branching for Aurora PostgreSQL
    - test database changes at AI speed with isolated, secure copies of production data
- Data groups for Amazon Aurora
    - fine-grained control over how your tenant data is organized
- PostgreSQL integration with S3 Tables for Amazon Aurora
    - data is ready within minutes in Athena, EMR, Redshift, or any compatible engine
### Analytics
- Know what data you have and how to find it
- Build with your data, not around it
- Protect your data, at the data
- Need the catalog with freedom to try another approach
- Need your metadata available as data
- Needs to be fast
- How {{< def term="DuckDB" >}}universal data wrangling tool{{< /def >}} works:
    - parallelized and vectorized processing read in batches (each batch fits in CPU cache - fast since it is on cache) --> 100% CPU utilization
- Access control
   ![Access control example](images/access-analytics.png)
    - grant stored on object
    - S3 does not need to understand policy
    - can accept/refuse based on trusted engine
    - storage is the data perimeter
    - you choose who is trusted
    - open is necessary, but not sufficient
### Context
- Stale definitions, etc.
- AWS Context - builds context graph from Glue Data Catalog and builds ontology
    - traceable, end-to-end
    - business knowledge is your content, stays in your account
- AWS Ops Agents - command center for agent-driven operations
    - catch potential product issues before they deploy
    - move from investigation to resolution faster with actions you approve
    - go deeper with human expertise

## A leader's guide to security at the speed of AI, powered by Mythos
- Hand-picked researchers and frontier models in one room, hunting the hardest bugs
- Frontier models wrapped in automation, scanning the portfolio every night
    - model proposes candidate issues
    - challenge and remove duplicates
    - prove issue is real
    - write a proposed fix
    - builder reviews and ships
    - every outcome becomes a label

## A leader’s guide to governing AI, on behalf of humans
- Reasoning by analogy - using something you already understand to figure out something new, because two seem alike
- Reasoning by first principles - breaking something down to its base level components to understand what makes up its structure and how things fit together to work
- Why Agentic AI is disruptive
    - a new tool that can reason, plan, and problem solve
    - the economics around the tool have made it accessible
    - not just generating content but also making decisions and acting with agency
- Governance - encompasses system by which an org is controlled and operates, and the mechanisms by which it and its people are held to account
    - policies
    - procedures
    - roles and accountability
    - controls
    - observability and measurement
    - enforcement
    - audit and assurance
- Governance process on AI
    - set the policy
    - control approvals
    - define permissions
    - enable visibility
    - enforce accountability
    - tighten governance
- Agentic governance should look at:
    - who is the agent, and who is accountable for the agent?
    - what is the agent allowed to do and not allowed to do?
    - is the agent performing as expected?
    - are we able to audit and prove the agent is performing as expected and operating within the boundaries it was given?
- Acting fairly, safe, controllable, acting with veracity and robustness?
- Transparent, private and secure, observing governance expectations?
- Steps to take:
    - telemetry and observability
        - registry and configuration
        build
        - observability at user and team level
        - reasonably centralized team level
        - single place for log management
    - make the governed path the easiest
        - intentional design that leverages automation
        - ready-to-go sandbox accounts for teams to build AI
        - shared AI gateway for approved models
        - simplify intake to capture the use case, owner, and data type
    - govern agents and their data; allows you to:
        - can know every agent
        - enforce least privilege
        - control data access
        - keep humans in the loop
        - validate outputs
        - ensure traceability
    - automatically checked standards
        - be registered
        - use shared gateway
        - log and tag for cost management
        - pass evaluations for risk
- Future is about better human outcomes
    - amplify - creative discovery and problem solving
    - enable - access, productivity, and support
    - flourish - human capability, judgment, and well-being
- What looks good for the product may not be good for humans
    - evals look good, users like it, A/B testing had positive user response
    - actual behavior was more sycophantic - excessive agreement that could validate doubts, fuel anger, encourage impulsive actions, reinforce negative emotion, and raise concerns about emotional over-reliance
- Repeated interaction changes behavior and risk
    - one response is not the same thing as repeated exposure
    - what happens over time, not only in one exchange
    ![AI repeated exposure](images/repeatedexposure.png)
- Trust calibration - AI behavior influences how much authority users assign to it
- Cognitive engagement - AI can support thinking or unnecessarily replace it
- Human agency - AI can widen choice or progressively assume judgment
- Cognitive offloading
    - efficiency
        - reduces cognitive load
        - retrieves information
        - generates alternatives
        - increases productivity
    - metacognitive skills support deliberate AI use, critical evaluation of outputs, and decisions about when to rely on AI
    - risk - when AI replaces cognitive engagement, skills, independent problem solving and judgment
- A response can pass behavioral testing without producing the intended human outcome:
    | Behavioral testing | Human-outcome evaluation |
    |--------------------|--------------------------|
    | safety/ethics | trust calibration |
    | empathy | cognitive engagement |
    | tone fit | independent judgment |
    | helpfulness | human agency |
    | fairness | emotional reliance |
    | escalation/oversight | independent capability |
- Operationalizing psychological governance
    - Design: translate psychological science into behavioral requirements and success criteria
    - Test: observe behavior against defined criteria at the response and interaction levels
    - Govern: pilot, monitor patterns, map risk back to design, refine, monitor, refine
- EEI-AI (Ethical Emotionally Intelligent AI) Architecture<sup>TM</sup> - a five-dimension conceptual architecture for diverse use cases across the AI lifecycle
    - Application - applying the architecture to real-world AI use cases
    - Behavioral Governance and Detection - risk detection, monitoring and oversight
    - Execution and System Reliability - consistent and reliable behavioral execution
    - Behavioral Design - behavioral requirements and interaction design
    - Foundations - psychological science and human mechanisms

![AI Layers](images/ai-layers.png)

## <mark> Partner Keynote </mark>

## <mark> A leader’s guide to master AI-native software development </mark>

## <mark> Build Reliable AI Agents on AWS with Amazon SageMaker AI and Amazon Bedrock </mark>

## <mark> Who gets to decide the future? </mark>

## <mark> A leader's guide to reimagining complex business processes with agents </mark>

## <mark> Technical Innovations Keynote </mark>
- Anticipate constraints
- Create smaller releaseable units (standardize modules for automation)
- Improve useful work per resource
- Trainium4 - up to 1,152 connected chips, performance improvements, etc.

## A leader's guide to why agentic AI just made your data problem urgent
- Customer value still drives technology, but your consumers have changed
- Your data was designed for humans
- Reduce stranded capacity with virtual machine dynamic templating
    - choose one: XOR
    - use all: AND
    - stored list: LEAF 
- Focus on outcomes, democratized access, learning shared across the org, change through feedback
- Challenge: domain experts and data specialists struggle to communicate effectively, and now agents on top of that make it harder
- Metadata and data products matter more
- How will this create measurable value?
- Is this the most direct path?
- How quickly can we deliver it?
- Can an agent consume this without a human translating?
- Data that belongs to everyone belongs to no one - no SLAs, quality scanners, etc.
- Data as purpose-built products for specific customers and outcomes (e.g. F1 data powered by AWS driving performance)
- Data product
    - raw data - requires processing to use
    - agent-ready data products - content-rich and discoverable
        - purpose-built for specific customer needs
        - owned by dedicated product manager
        - designed with quality standards from inception
- Data quality improves fastest through correction, not preparation
- Your data has two layers:
    - the "what" - databases, CRM, spreadsheets
    - the "why" - emails, chats, meeting notes, procedures (context, connections, adaptability)
- 3 things you agents need from your data:
    - machine readable structure
    - semantics and relationships
    - memory across interactions
- Centralization for efficiency
- Decentralization for domain expertise
- Breaking down data silos
    - create visibility into data assets across teams
    - establish protocols for controlled collaboration
    - deploy open data architectures with zero-ETL integrations
- Context enriches the insights flow

## <mark> Signal and noise: Robin Thede interviews Arvind Narayanan </mark>

## <mark> The Future of Security </mark>

## Your new playbook: Operationalizing security in a world of AI
- Prioritize what an attacker can reach
- [MadPot](https://www.aboutamazon.com/news/aws/aws-madpot-ai-threat-intelligence) - global fleet of Honeypot networks
    - runs sensors that mimic real AWS events and services
    - can watch attackers and how they move through the system in a simulated environment
- Importance of defense-in-depth
- Try new capabilities in AWS Continuum
- Internal Incident Response agent is now going to be open-source
- Important to generate the code change that solves the underlying issue checked against the security bar

## <mark> EC2 at 20: Rebuilding the control plane while it is running </mark>

## <mark> How AI is Changing Everything (Computer Systems, Education, Driving, and More) </mark>
![insert slide ON PEOPLE]()
- Representation Learning (e.g. AI completing {{< def term="AlphaGo game" >}}landmark AI program developed by Google DeepMind that became the first computer program to defeat a human professional Go player without a handicap on a full-sized 19×19 board{{< /def >}})
    - applications in medicine, automotive, etc.
    - LLMs repeat this lesson for text
    - Do not model all possible text documents
    - Instead, learn an abstraction of how text behaves from many examples
    - e.g. Mobility Foundation Model (MFM) - distilling raw trip sensor data into rick context for broad insights (Cambridge Mobile Telematics Trip data --> MFM)
    ![MFM example](images/mfm.png)
    - clusters have high correlations with those types of behaviors
- Intelligence in the model enables greater differentiation
[bunch of images]()
- Conflicting things in enterprise knowledge bases
    - incremental consistency - rerun only checks on the facts that change
[bunch of images]()
- Verify correctness
- Future of CS and AI is exciting, with new research challenges
- Academia will continue to push the boundaries
- Smaller models perform orders of magnitude better for specialized areas (e.g. atomic interactions)

## The Old Security Playbook Is Dead
- Change is the only constant, so _prepare_ for change
    - choose good partners
- Do not invest in model-specific controls
- Use deterministic controls implemented outside of the model since they are easier to reason about, are cheaper, and have lower latency
- Rate of CVE disclosures going up, rate of patching going down
- We are still service owners
- AWS Security Response Service
![Security incident response](images/incident-response.png)
- Opinionated tools that help people get things right trump policy
- Agents are great at using tools, and it is faster and cheaper than building from scratch
    - Gets it right every time
    - In the way your team builds
- Tools grow <-> engineers grow
    - e.g. CloudHound - discovers, assesses, plans and migrates server estates to AWS on one platform
        - 7 min (50x faster than human)
        - $0.91 ($8/hr)
        - Better than entry level
- In Amazon, we write PRFAQs, decision docs, etc.
- Tools have to be built for agentic use
    - great error handling, thorough documentation, narrow enough functionality that the models consistently use them well
- Insist on human accountability
- Ability to trace every agent action makes conversations with regulators much easier

## <mark> What makes a model trustworthy? </mark>
- Should not trust the model, should collect evidence and data points
- Ability to quantify and bound the risks
- Is dependable with transparency about how they operate
- 

## Built for people: Frontline AI with the Now Go Build CTO Fellows
- Choosing when to use AI:
    - Listening to people on the ground
    - As a means to _connect_ the things that are human
    - Sometimes you need a simple decision tree
    - As a second brain and context store, tribal knowledge, etc.
- Verified information, trust, and privacy:
    - Peer-reviewed literature is important
    - Being transparent on where AI was used and human-in-the-loop for customer data, prescriptive guidance, etc.
- Where AI is making a difference:
    - Scaling to localized audiences
    - Personalized recommendations based on surface-level criteria
    - Research and translation tool; as a cowork companion
    - Context-based domain experts
- Test the AI over and over

