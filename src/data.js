export const navLinks = [
  ['home','Home'],['fundamentals','Cloud Fundamentals'],['models','Service Models'],['deployment','Deployment Models'],
  ['architecture','Architecture'],['providers','Cloud Providers'],['applications','Applications'],['resources','Resources'],['contact','Contact']]

export const characteristics = [
  ['On-demand self-service','Provision a server or database from a console or API without filing a ticket.'],
  ['Broad network access','Services are reached over standard internet protocols from laptops, phones or other services.'],
  ['Resource pooling','One provider fleet serves many customers, with their workloads kept logically isolated.'],
  ['Rapid elasticity','Capacity grows or shrinks as demand changes, sometimes automatically.'],
  ['Measured service','Usage is metered, so you pay for what you run and can see where the spend goes.']]

export const flow = ['Your device','Internet','Provider edge and load balancer','Servers running your workload','Storage and databases']

export const layers = ['Applications','Data','Runtime','Middleware','Operating system','Virtualization','Servers','Storage','Networking']
export const models = {
  IaaS:{ name:'Infrastructure as a Service', you:5, blurb:'Rent virtual machines, networks and disks, then run whatever you like on top.',
    points:['Virtual machines and bare-metal options','Virtual networks, subnets and firewalls','Block, file and object storage','You patch the OS and manage the stack above it'],
    examples:'Amazon EC2, Azure Virtual Machines, Google Compute Engine' },
  PaaS:{ name:'Platform as a Service', you:2, blurb:'Push code and let the platform handle servers, runtimes and scaling.',
    points:['Managed runtimes for Node, Python, Java and others','Built-in database and queue integrations','Deploy from Git or a CLI','Less control over the underlying machine'],
    examples:'Google App Engine, Azure App Service, AWS Elastic Beanstalk, Heroku' },
  SaaS:{ name:'Software as a Service', you:0, blurb:'Finished software delivered through a browser or app.',
    points:['Nothing to install or patch','Subscription or per-user billing','Updates ship without your involvement','Usable from any signed-in device'],
    examples:'Gmail, Microsoft 365, Salesforce, Slack' }}

export const deployment = [
  ['Public cloud','Resources are owned by a provider and shared across customers.','Startups, web apps, spiky workloads, test environments.','Fast to start, no hardware to buy, wide service catalogue.'],
  ['Private cloud','Infrastructure dedicated to one organisation, on site or hosted.','Banks, government and healthcare systems with strict data rules.','Tighter control and customisation, but you carry the cost and the operations.'],
  ['Hybrid cloud','Private and public environments connected and used together.','Keep sensitive records in-house while bursting analytics to a public cloud.','Flexibility to place each workload where it fits; more integration work.'],
  ['Community cloud','Shared by several organisations with common requirements.','Universities sharing research computing, or agencies sharing a compliance baseline.','Costs and governance are split among members.']]

export const architecture = [
  ['Virtualization','A hypervisor splits one physical machine into several isolated virtual machines.'],
  ['Containers','Package an app and its dependencies to run consistently; they share the host kernel and start quickly.'],
  ['Load balancing','Spreads requests across healthy servers and removes failed ones from rotation.'],
  ['APIs','Defined HTTP interfaces that let the front end, other services and tools talk to your backend.'],
  ['Databases','Hold structured records the application reads and writes, usually behind the application layer.'],
  ['Cloud networking','Virtual networks, subnets, routing and firewall rules decide what can reach what.']]
export const stack = ['User','Internet','Cloud frontend','Application layer','Compute','Database and storage']

export const storage = [
  ['Object storage','Files stored as objects with metadata, accessed over HTTP','Images, backups, logs, static sites','Amazon S3, Azure Blob, Cloud Storage'],
  ['Block storage','Raw volumes attached to a server like a disk','Operating system disks, databases','Amazon EBS, Azure Disks, Persistent Disk'],
  ['File storage','Shared folders over network file protocols','Shared team files, legacy apps','Amazon EFS, Azure Files, Filestore'],
  ['Relational database','Tables with SQL and transactions','Orders, accounts, finance','Amazon RDS, Azure SQL, Cloud SQL'],
  ['NoSQL database','Flexible documents, key-value or wide-column data','Sessions, catalogues, high write volume','DynamoDB, Cosmos DB, Firestore']]

export const providers = [
  { name:'Amazon Web Services', short:'AWS', services:'EC2, Lambda, S3, RDS, DynamoDB, VPC, IAM', compute:'Virtual machines, containers (ECS, EKS) and serverless functions', storageT:'S3 objects, EBS volumes, EFS file systems', network:'VPC, Route 53, CloudFront', security:'IAM, KMS, Security Groups, CloudTrail', use:'General-purpose hosting, data platforms, event-driven systems' },
  { name:'Microsoft Azure', short:'Azure', services:'Virtual Machines, App Service, Blob Storage, Azure SQL, Entra ID', compute:'VMs, AKS containers and Azure Functions', storageT:'Blob, Azure Files, managed disks', network:'Virtual Network, Front Door, Application Gateway', security:'Entra ID, Key Vault, Defender for Cloud', use:'Organisations already using Windows Server, Microsoft 365 or .NET' },
  { name:'Google Cloud Platform', short:'GCP', services:'Compute Engine, Cloud Run, Cloud Storage, BigQuery, Firestore', compute:'VMs, GKE containers and Cloud Run', storageT:'Cloud Storage, Persistent Disk, Filestore', network:'VPC, Cloud Load Balancing, Cloud CDN', security:'Cloud IAM, Cloud KMS, Security Command Center', use:'Data analytics, machine learning and container-based apps' }]

export const security = [
  ['Identity and access management','Decides who can do what. Give each person and service the minimum permissions it needs.'],
  ['Authentication and authorization','Authentication proves identity (passwords, MFA); authorization checks what that identity may access.'],
  ['Encryption','Encrypt data in transit with TLS and at rest with keys, ideally managed in a key service.'],
  ['Network security','Firewalls, private subnets and security groups limit exposure to the public internet.'],
  ['Backup strategies','Keep copies in another region, test restores, and define recovery time and recovery point goals.'],
  ['Shared responsibility','The provider secures the facilities and platform; you secure your configuration, identities and data.'],
  ['Compliance and privacy','Regulations such as GDPR or HIPAA apply to your data wherever it runs; choose regions and controls accordingly.']]

export const benefits = [['Scalability','Add capacity during a traffic spike and release it afterwards.'],['Flexibility','Try a new database or region in minutes.'],['Cost efficiency','Swap upfront hardware for usage-based billing.'],['Availability','Spread workloads across zones to survive a data-centre failure.'],['Collaboration','Teams edit and review the same files and environments.'],['Global access','Serve users from regions close to them.']]
export const challenges = [['Security risks','Misconfigured storage and over-broad permissions cause most real incidents.'],['Internet dependency','No connection or a degraded link means no access.'],['Vendor lock-in','Proprietary services make moving later costly.'],['Downtime','Providers have outages; design for failure.'],['Data privacy','Know where data lives and who can read it.'],['Cost management','Forgotten resources and data transfer fees add up quietly.']]

export const everyday = [
  ['Google Drive','Files are split and replicated across data centres, so a lost laptop does not mean lost work.'],
  ['Gmail','Mail is stored server-side and indexed for search, which is why it looks the same on every device.'],
  ['YouTube','Uploads are transcoded into several resolutions and served from edge caches near viewers.'],
  ['Netflix','Streaming runs on AWS, while video files are delivered through its own content network.'],
  ['Online banking','Requests pass through authentication, fraud checks and transactional databases.'],
  ['Collaborative apps','Tools like Google Docs sync small edits between users in near real time.'],
  ['Social media','Feeds are assembled from distributed databases and cached close to users.'],
  ['Online education','Video lectures, quizzes and grading run on elastic back ends that handle exam-day peaks.']]
export const trends = [
  ['Serverless','Run functions without managing servers, billed per execution. Example: AWS Lambda.'],
  ['Edge computing','Process data near where it is produced to cut latency. Example: CDN functions.'],
  ['AI cloud services','Hosted model training, inference and managed AI APIs.'],
  ['Multi-cloud','Use more than one provider to reduce dependence or pick best-fit services.'],
  ['Cloud-native','Microservices, containers and CI/CD designed for the cloud from the start.'],
  ['IoT integration','Devices send telemetry to cloud platforms for storage and analysis.']]

export const quiz = [
  ['Which model gives you virtual machines but leaves OS patching to you?',['IaaS','PaaS','SaaS','FaaS'],0],
  ['Gmail is an example of which service model?',['IaaS','PaaS','SaaS','Private cloud'],2],
  ['Which storage type suits images and backups accessed over HTTP?',['Block','Object','File','In-memory'],1],
  ['Under the shared responsibility model, who configures your IAM permissions?',['The provider','The customer','Nobody','The ISP'],1],
  ['Combining a private cloud with a public cloud is called?',['Community cloud','Edge','Hybrid cloud','Multi-tenant'],2]]
export const faq = [
  ['Is the cloud just someone else\'s computer?','In a sense, but with automation, metering and APIs on top. That is what separates it from ordinary hosting.'],
  ['Is cloud storage safe?','It can be, if encryption, access control and backups are set up correctly. Most breaches come from configuration mistakes.'],
  ['Do I need to learn one provider first?','Pick one. Concepts like VMs, buckets and IAM transfer across AWS, Azure and Google Cloud.'],
  ['What is the difference between a container and a VM?','A VM includes its own operating system; containers share the host kernel and are lighter.'],
  ['Can I try this for free?','All three major providers offer free tiers or credits; check their current terms.']]
export const resources = [
  ['AWS Documentation','https://docs.aws.amazon.com'],['Microsoft Learn: Azure','https://learn.microsoft.com/azure'],
  ['Google Cloud Documentation','https://cloud.google.com/docs'],['NIST SP 800-145: Cloud definition','https://csrc.nist.gov/pubs/sp/800/145/final'],
  ['Cloud Native Computing Foundation','https://www.cncf.io']]
