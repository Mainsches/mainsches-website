---
locale: en
slug: what-is-local-ai
title: What is local AI and when does it make sense for businesses?
seoTitle: What is local AI, and when does it make sense?
description: Local AI explained in plain terms, with memory requirements, running effort, limitations and the questions a business should settle first.
summary: Local AI processes text and documents on hardware that a business controls itself. This article explains what that means in practice, what it costs, and when a cloud service is the better choice.
keyFindings:
  - What matters is where model inference happens—and whether the whole application actually avoids unwanted data transfers.
  - Memory determines which models a device can run. Compressed models need less space for the weights; the effect on output depends on the model, method and task.
  - Local AI suits recurring, clearly defined tasks that involve confidential documents. For rare or very demanding tasks, the cloud often makes more sense.
  - Local models make mistakes too, and data protection law applies to them in the same way.
---

## What does “local AI” mean? {#definition}

> [!DEFINITION]
> Local AI means running AI models on devices or servers in an environment controlled by your organisation. With fully local inference, inputs are processed within that environment to compute the model’s answer.

Today the term usually refers to language models. They read and write text: they summarise, answer questions, draft replies or pull individual details out of a document. In technical terms, such a model is a large file of learned numerical values, called parameters. A program loads the file into memory and builds the answer step by step in small text units called tokens. A token may be a whole word, part of a word or individual characters.

If the computer stands in your own office, that is local AI. Whether a rented server in a nearby data centre also counts is a matter of opinion. A simpler question helps you judge it: who has access to the machine that runs the inference?

It is important to separate model inference from the application as a whole. A chat window, a link to a document store or an update service may open additional external connections. Whether and what data is exchanged depends on the components in use and on configuration—not on the label “local” alone.

## How does it differ from external processing? {#difference}

With a cloud service, your device sends the question and the document to a provider. The provider calculates the answer in its data centre and sends it back. With local inference, that path is not needed for the model calculation.

Installing something locally is no guarantee in itself. Take Ollama, a widely used program for running language models. According to its maker, prompts stay on the device as long as a model runs locally. The same software also offers models in the maker's cloud, and that feature can be switched off. [](source:ollama-faq) Anyone who wants to promise “local” therefore has to know the settings, review connected services and check network traffic.

Table: Three ways of running AI compared

| Question | Local | Cloud service | Hybrid |
| --- | --- | --- | --- |
| Where does processing happen? | On your own hardware | At the provider | Depends on the task |
| Who runs the system? | You or your IT partner | The provider | Both, with a clear split |
| What do you pay for first? | Hardware and setup | Depends on the service, integration and pricing model (often subscription or usage-based) | Elements of both, e.g. hardware plus a cloud plan |
| What limits performance? | Hardware, software, model, concurrent requests and utilisation | Plan, provider infrastructure and load | How work is split and both operating models |
| What happens without internet? | Possible when every required component runs on site | The service is unreachable | Only the on-site part, if it is fully self-contained |

## Which tasks run on your own hardware? {#tasks}

Tasks with a narrow scope work well, provided someone can check the result quickly:

- summarising long documents such as minutes or reports
- extracting details such as dates, quantities or customer numbers from text
- sorting incoming messages by topic
- drafting replies and standard texts
- answering questions about your own documents

### Asking questions about your own documents {#own-documents}

A language model does not know your contracts and manuals. To let it answer questions about them, a separate program first finds the relevant passages and hands them to the model along with the question. The method is called *retrieval-augmented generation*, or RAG, and was described under that name in 2020. [](source:rag)

This has two everyday advantages. New documents become available without anyone retraining the model. And the answer can point to the passage it used, so you can check it against the original.

Quality then depends heavily on the search. If it misses the right passage, even a good model is of little help. Poorly scanned pages, outdated versions and duplicate files show up directly in the answers.

## What hardware do you need? {#hardware}

The first question is whether the model weights fit into available memory. On a computer with a separate graphics card, the memory on that card matters most, because the calculation runs fastest there.

Models can be made smaller by storing their numerical values at lower precision. This is called quantisation and reduces the memory needed for the weights. How much that affects output depends on the model, the quantisation method and the task. The Hugging Face documentation gives approximate figures for a model with 8 billion parameters—for the model weights only, not total runtime memory: [](source:quantization)

Table: Approximate memory needed for the parameters of a model with 8 billion parameters (figures: Hugging Face)

| Storage format | Memory needed |
| --- | ---: |
| 16-bit (bf16) | 16 GB |
| 8-bit | 8 GB |
| 4-bit | 4 to 5 GB |

At runtime, additional memory is needed beyond the table: for the text being processed (context), intermediate results, parallel requests and the software stack. Long documents and many simultaneous requests increase this requirement substantially.

If memory is insufficient, what happens depends on the software and configuration: the system may slow down, queue requests, offload parts of the model to other memory or reject requests. [](source:ollama-faq)

Whether several people can work at once cannot be answered with a blanket “you need a dedicated server”. What counts includes the number of concurrent requests, model size, context length, available memory, expected response time and actual usage patterns. For a first trial, a well-equipped workstation you already own is often enough for a few users. Buy extra hardware only once a test with your own documents has shown which model is sufficient and what parallelism you expect.

## What does it cost to run? {#costs}

Cloud services charge per person or by usage. With local AI, spending is distributed differently: hardware and setup investment, ongoing operation (electricity, maintenance, administration) and utilisation. Each additional request adds marginal electricity and compute cost—usually small compared with the overall system, but not zero. An idle machine still costs money while delivering no benefit.

Working time is often underestimated. Someone has to

- update programs and models,
- grant and withdraw access rights,
- create backups and test restoring them,
- check after every change of model that the results are still right.

Whether this pays off depends on how much the system is used. If a task runs every day, the effort is spread over many cases. For a few requests a week, a server of your own is often hard to justify on cost alone—and several users do not automatically require one.

## Where are the limits? {#limits}

### Wrong answers {#wrong-answers}

Language models can state false information convincingly. NIST, the US standards institute, attributes this to the way they work: they predict the statistically likely next token. The result is often correct, but sometimes false or contradictory. [](source:nist) Where the model runs makes no difference. Wherever a mistake has consequences, a human check belongs in the process.

### Performance {#performance}

The most capable models are too large for ordinary office hardware. In multi-step analysis, less common languages or demanding programming work, a smaller local model can do noticeably worse. Only a test with real examples shows whether it is sufficient for your task.

### Security {#security}

Local does not automatically mean secure. Documents and emails can contain instructions that manipulate how a model behaves. OWASP calls this indirect prompt injection and recommends measures such as minimal access rights and human approval for risky actions. [](source:owasp) An assistant that reads documents should therefore not be able to send messages or delete data without asking.

### Data protection {#data-protection}

Swiss data protection law applies directly to AI-supported data processing, as the Federal Data Protection and Information Commissioner points out. [](source:edoeb) This holds regardless of where the model runs. Your own server also needs appropriate technical and organisational measures to keep data secure (Art. 8 FADP).

Local processing can reduce some risks and reliance on third-party providers, but it does not automatically meet every legal obligation. If an external provider processes personal data for you, you must satisfy yourself that it can guarantee data security (Art. 9 FADP). If the data goes abroad, further conditions apply (Art. 16 FADP). [](source:dsg) Practical organisational measures—such as documentation, access control or deletion concepts—are often advisable, even though they vary by context. This section is an overview of Swiss law and does not replace legal advice.

## When is cloud or hybrid the better choice? {#cloud-or-hybrid}

A cloud service is usually the better fit if

- you first want to find out whether AI helps with a task at all,
- the content is public or uncritical,
- demand fluctuates widely,
- the task calls for a particularly capable model,
- nobody can take on running a machine of your own.

A hybrid setup divides the work. A model on your premises might evaluate customer files, for example, while a cloud service polishes text for the website. This requires a written rule on which data may leave the company. Without one, everyone decides for themselves from day to day.

## What should you settle before you start? {#questions-before-you-start}

1. **Which task should improve?** Describe one specific step and how long it takes today.
2. **Which data is involved?** Note whether it includes personal data, trade secrets or documents protected by contract.
3. **How will you recognise a good result?** For an initial trial, twenty to thirty representative examples are often useful—as an illustrative starting point, not a universal or statistically representative sample size. Use authorised, anonymised or synthetic cases where appropriate. Additional, independently compiled examples help you test conclusions more reliably.
4. **What happens when something goes wrong?** Decide who checks and who has the final say.
5. **How many people will use it at the same time?** This influences model choice, parallelism and memory needs.
6. **Who will look after the system a year from now?** Name a person or a partner before you buy anything.

If you can answer the first three questions, you have enough for a small trial. If it goes well with your own examples, you can decide on hardware and operation. If it goes badly, you have lost little time and know why.