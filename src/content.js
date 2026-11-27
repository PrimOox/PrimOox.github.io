// Single source of truth for the website, the PDF résumés and the .docx résumés.
// Edit this file, then run `npm run build` (see README.md).

const shared = {
  name: "Diego de Oliveira Alves Pereira",
  shortName: "Diego Pereira",
  email: "diego_oliveira_alves@hotmail.com",
  phone: "+55 44 99944-5880",
  linkedin: "https://www.linkedin.com/in/primosource/",
  github: "https://github.com/PrimOox",
  site: "https://primoox.github.io",
};

module.exports = {
  shared,

  en: {
    lang: "en",
    file: "Diego_Pereira_CV_EN",
    title: "Cloud & AI Platform Engineer (AWS)",
    location: "Maringá, Brazil · Remote (UTC-3)",
    ui: {
      switchLabel: "Português",
      switchHref: "/pt/",
      downloadCv: "Download CV (PDF)",
      downloadCvAlt: "Word version",
      email: "Email",
      work: "Selected work",
      workIntro: "Client names stay private; the problems and the results are real.",
      experience: "Experience",
      skills: "Skills",
      certs: "Certifications",
      education: "Education",
      languages: "Languages",
      contact: "Let's talk",
      contactText: "Open to remote roles in AI platform, cloud platform and data platform engineering.",
      stackCaption: "The layers I build under AI products",
      layers: [
        ["AI", "Retrieval, embeddings, LLM context and cost"],
        ["Platform", "Kubernetes, ECS, Terraform, Pulumi, CI/CD"],
        ["Data", "S3, Iceberg, Trino, Glue, DMS"],
      ],
      updated: "Updated",
      present: "Present",
    },
    hero: {
      headline: "I build the AWS platforms that AI products run on.",
      sub: "Cloud and AI platform engineer working remotely from Brazil. Four years of infrastructure as code, containers and data platforms delivered for 15+ companies, now focused on retrieval, LLM infrastructure and keeping cloud bills under control.",
    },
    summary:
      "Cloud & AI Platform Engineer with 4+ years building data and cloud platforms on AWS. At DNX Brasil, an AWS consultancy, delivered platforms for 15+ clients in transportation, legal, insurance and healthcare: Infrastructure as Code (Terraform, Pulumi), containerized workloads (EKS, ECS Fargate), lakehouse architectures and LLM retrieval with vector embeddings. Cut infrastructure costs by more than 80% by moving MySQL RDS analytics workloads to an Iceberg lakehouse on S3 queried with Trino. Three AWS certifications, including Solutions Architect – Associate.",
    work: [
      {
        title: "Cut analytics infrastructure costs by more than 80%",
        context: "Consulting clients running analytics on MySQL RDS",
        body: "Analytical queries were competing with production on expensive RDS instances. I moved them to an Apache Iceberg lakehouse on S3: AWS DMS replicates changes (CDC), Glue converts them to Iceberg, Trino serves queries, and Step Functions refresh materialized views on a schedule. Custom CloudWatch metrics and Grafana dashboards track latency, data quality and cost.",
        stack: "DMS, Glue, Iceberg, S3, Trino, Step Functions, Lambda, Grafana",
      },
      {
        title: "Gave an LLM the right context without flooding the prompt",
        context: "Healthcare metadata platform",
        body: "An assistant had to reason over a large schema whose fields hold many possible values, such as medical specialties. I indexed tables and columns as vector embeddings on Amazon S3 Vectors and added a fuzzy-matching pre-filter (RapidFuzz on ElastiCache/Valkey) that narrows high-cardinality values before they reach the model, keeping prompts small and answers grounded.",
        stack: "OpenMetadata, PostgreSQL, S3 Vectors, RapidFuzz, Valkey, Pulumi",
      },
      {
        title: "Made a 2.4-billion-row migration finish",
        context: "MySQL to Iceberg pipeline",
        body: "IDs were spread across a range of about 94 trillion, so chunking by ID range produced a huge number of empty iterations. I replaced it with row-based boundary lookups, cutting iterations by orders of magnitude, with checkpoints per table so runs resume safely.",
        stack: "Python, Trino, Iceberg, Docker",
      },
      {
        title: "Put a hand-built AWS environment under code",
        context: "Data platform with no infrastructure as code",
        body: "More than 20 live resources (EC2, DMS, Glue, Lambda, Step Functions, EventBridge) had been created by hand. I imported them into Pulumi without recreating anything, so every later change goes through review and CI/CD.",
        stack: "Pulumi, Terraform/OpenTofu, GitHub Actions",
      },
    ],
    jobs: [
      {
        company: "DNX Brasil", place: "Remote", role: "Data Engineer", dates: "07/2023 – Present",
        intro: "AWS consultancy. Platforms for 15+ clients in transportation, legal, insurance and healthcare.",
        bullets: [
          "Cut infrastructure costs by more than 80% by migrating MySQL (RDS) analytics workloads to an Apache Iceberg lakehouse on S3, using AWS DMS (CDC), Glue and Trino.",
          "Built an LLM retrieval layer for a metadata platform (OpenMetadata + PostgreSQL): vector embeddings on Amazon S3 Vectors plus a RapidFuzz + Redis (ElastiCache/Valkey) pre-filter that narrows high-cardinality values before they reach the LLM.",
          "Brought 20+ live AWS resources (EC2, DMS, Glue, Lambda, Step Functions, EventBridge) under Pulumi; built Terraform/OpenTofu modules and GitHub Actions pipelines for ECS Fargate deployments.",
          "Ran containerized and orchestrated workloads on EKS, ECS Fargate (ECS Exec via SSM) and Airflow across multiple client projects, plus private-subnet Trino clusters on EC2.",
          "Built platform observability with Lambda-driven CloudWatch metrics and Grafana dashboards for query performance, pipeline latency, data quality, workflow status and cost.",
          "Optimized a MySQL-to-Iceberg pipeline over ~2.4 billion rows in a sparse ID space with row-based boundary lookups, cutting iterations by orders of magnitude.",
          "Implemented multi-tenant row-level security for embedded Apache Superset dashboards in a Flask app, using guest tokens and dynamic RLS rules.",
          "Built serverless processing for a legal-data platform: Pulumi (Python) IaC, a Lambda processor writing to 10 tables and 20+ Pydantic validation models.",
        ],
      },
      {
        company: "Mentors Tecnologia", place: "Maringá", role: "Data Engineer", dates: "07/2022 – 06/2023",
        bullets: [
          "Built and maintained ETL/ELT pipelines and data warehouses with Pentaho (PDI) and SQL, reducing production errors.",
          "Supported a data lake built with Python, dbt, Airflow and Terraform.",
          "Automated CI/CD with GitHub Actions, Bitbucket Pipelines and Jenkins.",
        ],
      },
      {
        company: "TecnoSpeed", place: "Maringá", role: "Technical Consultant", dates: "02/2018 – 04/2020",
        bullets: [
          "Supported third-party developers integrating APIs and components (OCX/BPL) and wrote technical documentation.",
          "Built internal tools and product demos in several languages for sales and customer onboarding.",
        ],
      },
    ],
    earlier: [
      ["Benner Health", "Trainee Developer", "2016"],
      ["UOL BoaCompra", "Support Analyst", "2013 – 2014"],
    ],
    earlierLabel: "Earlier",
    skills: [
      ["AI & LLM", "Vector embeddings, Amazon S3 Vectors, retrieval pre-filtering (RapidFuzz), Redis/Valkey, Python LLM integrations"],
      ["AWS", "EKS, ECS Fargate, EC2, Lambda, Step Functions, EventBridge, S3, Glue, DMS, Athena, Lake Formation, RDS, ElastiCache, IAM, SSM, CloudWatch"],
      ["IaC & DevOps", "Terraform/OpenTofu, Pulumi, Docker, Kubernetes (EKS), GitHub Actions, Bitbucket Pipelines, Jenkins"],
      ["Data", "Python, SQL, Apache Iceberg, Trino, dbt, Airflow, Kestra, Spark/PySpark, Polars, Pandas, SeaTunnel, Pydantic"],
      ["Databases", "PostgreSQL, MySQL, Redshift, DynamoDB, SQL Server, Oracle, MongoDB"],
      ["Exposure", "Snowflake, Databricks, BigQuery, Kafka, Kinesis"],
    ],
    certs: [
      ["AWS Certified Solutions Architect – Associate", "2025"],
      ["AWS Certified Data Engineer – Associate", "2024"],
      ["AWS Certified Cloud Practitioner", "2024"],
    ],
    edu: ["Bachelor's in Information Systems", "Faculdade Alvorada, Maringá", "2012 – 2016"],
    langs: [["Portuguese", "native"], ["English", "advanced"], ["Spanish", "basic"]],
  },

  pt: {
    lang: "pt-BR",
    file: "Diego_Pereira_Curriculo_PT",
    title: "Cloud & AI Platform Engineer · Engenheiro de Dados (AWS)",
    location: "Maringá, PR · Remoto",
    ui: {
      switchLabel: "English",
      switchHref: "/",
      downloadCv: "Baixar currículo (PDF)",
      downloadCvAlt: "Versão Word",
      email: "E-mail",
      work: "Trabalhos em destaque",
      workIntro: "Os nomes dos clientes ficam em sigilo; os problemas e os resultados são reais.",
      experience: "Experiência",
      skills: "Competências",
      certs: "Certificações",
      education: "Formação",
      languages: "Idiomas",
      contact: "Vamos conversar",
      contactText: "Aberto a vagas remotas de engenharia de plataforma de IA, cloud e dados.",
      stackCaption: "As camadas que construo por baixo de produtos de IA",
      layers: [
        ["IA", "Retrieval, embeddings, contexto e custo de LLM"],
        ["Plataforma", "Kubernetes, ECS, Terraform, Pulumi, CI/CD"],
        ["Dados", "S3, Iceberg, Trino, Glue, DMS"],
      ],
      updated: "Atualizado em",
      present: "Atual",
    },
    hero: {
      headline: "Construo as plataformas na AWS onde produtos de IA rodam.",
      sub: "Engenheiro de plataforma cloud e IA, trabalhando remoto do Brasil. Quatro anos de infraestrutura como código, containers e plataformas de dados entregues para mais de 15 empresas, agora com foco em retrieval, infraestrutura de LLM e conta de cloud sob controle.",
    },
    summary:
      "Engenheiro de plataforma cloud e IA com mais de 4 anos construindo plataformas de dados e cloud na AWS. Na DNX Brasil, consultoria AWS, entreguei plataformas para mais de 15 clientes dos setores de transportes, jurídico, seguros e saúde: infraestrutura como código (Terraform, Pulumi), workloads em containers (EKS, ECS Fargate), arquiteturas lakehouse e retrieval para LLMs com embeddings vetoriais. Reduzi custos de infraestrutura em mais de 80% migrando cargas analíticas do MySQL RDS para um lakehouse Iceberg no S3 consultado com Trino. Três certificações AWS, incluindo Solutions Architect – Associate.",
    work: [
      {
        title: "Redução de mais de 80% no custo de infraestrutura analítica",
        context: "Clientes de consultoria com analytics rodando no MySQL RDS",
        body: "Consultas analíticas disputavam recursos com a produção em instâncias RDS caras. Movi essa carga para um lakehouse Apache Iceberg no S3: o AWS DMS replica as mudanças (CDC), o Glue converte para Iceberg, o Trino atende as consultas e Step Functions atualizam as materialized views. Métricas no CloudWatch e dashboards no Grafana acompanham latência, qualidade de dados e custo.",
        stack: "DMS, Glue, Iceberg, S3, Trino, Step Functions, Lambda, Grafana",
      },
      {
        title: "Contexto certo para o LLM sem inflar o prompt",
        context: "Plataforma de metadados na área de saúde",
        body: "Um assistente precisava raciocinar sobre um schema grande, com campos de muitos valores possíveis, como especialidades médicas. Indexei tabelas e colunas como embeddings no Amazon S3 Vectors e criei um pré-filtro de busca aproximada (RapidFuzz no ElastiCache/Valkey) que reduz os valores de alta cardinalidade antes de chegarem ao modelo, mantendo os prompts enxutos.",
        stack: "OpenMetadata, PostgreSQL, S3 Vectors, RapidFuzz, Valkey, Pulumi",
      },
      {
        title: "Uma migração de 2,4 bilhões de linhas que finalmente termina",
        context: "Pipeline MySQL para Iceberg",
        body: "Os IDs estavam espalhados num intervalo de cerca de 94 trilhões, e o particionamento por faixa de ID gerava uma quantidade enorme de iterações vazias. Troquei por busca de limites por linha, reduzindo as iterações em ordens de grandeza, com checkpoints por tabela para retomar com segurança.",
        stack: "Python, Trino, Iceberg, Docker",
      },
      {
        title: "Um ambiente AWS feito à mão, agora em código",
        context: "Plataforma de dados sem infraestrutura como código",
        body: "Mais de 20 recursos em produção (EC2, DMS, Glue, Lambda, Step Functions, EventBridge) tinham sido criados manualmente. Importei todos para o Pulumi sem recriar nada, e toda mudança passou a ter revisão e CI/CD.",
        stack: "Pulumi, Terraform/OpenTofu, GitHub Actions",
      },
    ],
    jobs: [
      {
        company: "DNX Brasil", place: "Remoto", role: "Engenheiro de Dados", dates: "07/2023 – Atual",
        intro: "Consultoria AWS. Plataformas para mais de 15 clientes de transportes, jurídico, seguros e saúde.",
        bullets: [
          "Reduzi custos de infraestrutura em mais de 80% migrando cargas analíticas do MySQL (RDS) para um lakehouse Apache Iceberg no S3, com AWS DMS (CDC), Glue e Trino.",
          "Construí uma camada de retrieval para LLM numa plataforma de metadados (OpenMetadata + PostgreSQL): embeddings no Amazon S3 Vectors e um pré-filtro com RapidFuzz + Redis (ElastiCache/Valkey) que reduz valores de alta cardinalidade antes de chegarem ao LLM.",
          "Coloquei mais de 20 recursos AWS já existentes (EC2, DMS, Glue, Lambda, Step Functions, EventBridge) sob gestão do Pulumi; criei módulos Terraform/OpenTofu e pipelines GitHub Actions para deploys em ECS Fargate.",
          "Operei workloads em containers e orquestrados com EKS, ECS Fargate (ECS Exec via SSM) e Airflow em diversos projetos, além de clusters Trino em subnet privada no EC2.",
          "Implementei observabilidade com métricas no CloudWatch via Lambda e dashboards no Grafana para performance de queries, latência de pipelines, qualidade de dados, status de workflows e custo.",
          "Otimizei um pipeline MySQL→Iceberg de ~2,4 bilhões de linhas com IDs esparsos usando busca de limites por linha, reduzindo as iterações em ordens de grandeza.",
          "Implementei Row Level Security multi-tenant para dashboards do Apache Superset embutidos numa aplicação Flask, com guest tokens e regras RLS dinâmicas.",
          "Desenvolvi processamento serverless para uma plataforma de dados jurídicos: IaC com Pulumi (Python), processador Lambda gravando em 10 tabelas e mais de 20 modelos de validação Pydantic.",
        ],
      },
      {
        company: "Mentors Tecnologia", place: "Maringá", role: "Engenheiro de Dados", dates: "07/2022 – 06/2023",
        bullets: [
          "Desenvolvi e mantive pipelines ETL/ELT e data warehouses com Pentaho (PDI) e SQL, reduzindo erros em produção.",
          "Dei suporte a um data lake construído com Python, dbt, Airflow e Terraform.",
          "Automatizei CI/CD com GitHub Actions, Bitbucket Pipelines e Jenkins.",
        ],
      },
      {
        company: "TecnoSpeed", place: "Maringá", role: "Consultor Técnico", dates: "02/2018 – 04/2020",
        bullets: [
          "Atendi desenvolvedores parceiros na integração de APIs e componentes (OCX/BPL) e escrevi documentação técnica.",
          "Criei ferramentas internas e demonstrações de produto em várias linguagens para vendas e onboarding de clientes.",
        ],
      },
    ],
    earlier: [
      ["Benner Saúde", "Desenvolvedor Trainee", "2016"],
      ["UOL BoaCompra", "Analista de Suporte", "2013 – 2014"],
    ],
    earlierLabel: "Anteriormente",
    skills: [
      ["IA & LLM", "Embeddings vetoriais, Amazon S3 Vectors, pré-filtragem para retrieval (RapidFuzz), Redis/Valkey, integrações com LLM em Python"],
      ["AWS", "EKS, ECS Fargate, EC2, Lambda, Step Functions, EventBridge, S3, Glue, DMS, Athena, Lake Formation, RDS, ElastiCache, IAM, SSM, CloudWatch"],
      ["IaC & DevOps", "Terraform/OpenTofu, Pulumi, Docker, Kubernetes (EKS), GitHub Actions, Bitbucket Pipelines, Jenkins"],
      ["Dados", "Python, SQL, Apache Iceberg, Trino, dbt, Airflow, Kestra, Spark/PySpark, Polars, Pandas, SeaTunnel, Pydantic"],
      ["Bancos de dados", "PostgreSQL, MySQL, Redshift, DynamoDB, SQL Server, Oracle, MongoDB"],
      ["Contato inicial", "Snowflake, Databricks, BigQuery, Kafka, Kinesis"],
    ],
    certs: [
      ["AWS Certified Solutions Architect – Associate", "2025"],
      ["AWS Certified Data Engineer – Associate", "2024"],
      ["AWS Certified Cloud Practitioner", "2024"],
    ],
    edu: ["Bacharelado em Sistemas de Informação", "Faculdade Alvorada, Maringá", "2012 – 2016"],
    langs: [["Português", "nativo"], ["Inglês", "avançado"], ["Espanhol", "básico"]],
  },
};
