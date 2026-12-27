# Cloud

The cloud is a new technology whose purpose is to provide a service to the consumer by making resources accessible over the internet.

Before we understand how the cloud works, it's worth talking about the regular situation - on premises infrastructure.

That's a "regular" physical infrastructure, based on physical servers in server farms, classic and, as they say, traditional. To manage this infrastructure you have to take care of hardware, patches, security, maintenance staff and more. The main downside is the cost and the maintenance, but the upside is that it gives you full control over the assets.

Because of all these downsides, big companies like amazon, google, alibaba and others set up various cloud infrastructures that provide services according to consumers' needs:

| Name | Purpose | Example |
|---|---|---|
| infrastructure as a service IAAS | The cloud provides virtual infrastructure (like virtual machines, storage), but the customer still manages the infrastructure themselves. | Renting infrastructure to set up virtual web servers for hosting a site. |
| container as a service CAAS | The cloud provides a whole infrastructure and architecture, the customer only manages their own container with the application on it. | Docker running an application, managed from within AWS infrastructure. |
| software as a service SAAS | The cloud provides the customer with a certain service, a whole product. The customer simply uses it. | Storing photos with google photos, sending and storing emails with gmail. |
| platform as a service PAAS | The cloud manages all the hardware and infrastructure, the customer manages their whole application and data. | Uploading a project to a ready-made platform |
| function as a service/serverless FAAS | The cloud lets you spin up functions that perform actions when needed, instead of spinning up a dedicated server for it. | A site that sends a customer a birthday email with a discount does it using lambda when needed, and not using a mail server that's always up. |

---

Now that we've understood the types of services you can get from the cloud, it's important to understand how it's built.

### Risks in the cloud:

**Confidentiality** - In the cloud, assets are stored on public infrastructure, so the user has no way of knowing what happens to the information they hand over to the cloud, from the moment it arrives. Of course the responsibility is on the provider, but no user has a real way of knowing what became of their information.

**Virtualization** - Sharing resources between users is made possible by virtualization, so there's a need for encryption, isolation and communication-security mechanisms between virtual machines. In multitenant (multi-user) environments, users aren't completely isolated, which can be a problem and lead to one user's information being exposed by another.

**APIs** - The cloud often uses an API for communication between client and provider. If the API isn't secure and contains various weaknesses, it can pose a risk.

**Permissions** - It's very important to verify permissions and unauthorized access to different places in the cloud.

---

### Virtualization

A really really important term to understand before we move on to the cloud topic, because it's really relevant. Virtualization means that one computer can become many virtual computers that "ride" on its hardware.

To create virtual computers on top of one physical computer you need "hypervisor" software like VMWARE, for example. It manages all the VMs (the virtual machines).

Virtualization can show up not only as virtual computers, but also as virtual networks, storage and more, but that's less relevant to this part.

---

There are many cloud companies in the world, but the main and leading ones on the market are Microsoft's AZURE and Amazon's AWS.

AWS is the oldest, it provides various services, among them DB, storage (S3), virtual servers (EC2), Lambda functions, logging monitoring and permission management.

AZURE, Microsoft's cloud, as its name suggests, focuses heavily on integration with its own tools, Windows, Office, Active Directory. In short - convenient for organizations that already work with Microsoft's tools.
