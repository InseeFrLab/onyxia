import type { Translations } from "../types";

export const translations: Translations<"en"> = {
    Header: {
        contact: "Contact us",
        "our instance": "Our instance",
        documentation: "Documentation"
    },
    Footer: {
        "edit this website": "Edit this website"
    },
    Hero: {
        tagline: "The data science cloud you host yourself",
        subtitle:
            "Onyxia turns your Kubernetes cluster into a self-service platform for your data teams: VS Code, Jupyter or RStudio in one click, already connected to their data and AI assistants. Open source, on your infrastructure, even air-gapped."
    },
    Partners: {
        "read testimonials": "Read testimonials"
    },
    InAction: {
        "Onyxia in action": "Onyxia in action"
    },
    Features: {
        "what is onyxia title": "What is Onyxia?",
        "what is onyxia body": `Onyxia enables data scientists to work with modern cloud based technologies even
if they are not well versed into computing.  
At its core Onyxia is a web UI that turns a helm chart repo into a catalog of services.
Onyxia enables to provide your data scientists with a nice and intuitive interface for launching [containers](https://wwww.docker.com/) like [Spark, RStudio or Jupyter](https://datalab/sppcloud.fr/catalog).  
On top of that Onyxia features a tight S3 integration via [MinIO](https://min.io/) or [Amazon S3](https://aws.amazon.com/s3/).`,
        "install now": "Access the deployment guide",
        "article 1 title": "Build your catalog of services or use the builtin one",
        "article 1 body": `Build a custom offer of services by setting up
your own depot of Helm charts. All is [well documented](https://docs.onyxia.sh/contributing/catalog-of-services).  
You can also opt for using [the default catalog](https://datalab.sspcloud.fr/catalog).`,
        "article 2 title": "Services configurations",
        "article 2 body": `Onyxia automatically generates a form from the Helm chart that enables users to configure their services.
As an Onyxia administrator you can also decide to pre fill some values based on what is known about the user.  
This mechanism enables for example to inject the correct environment variables so that the user can easily connect to his S3 bucket within his service.`,
        "article 3 title": "Sign in once, everything is connected",
        "article 3 body": `Your teams sign in with the identity provider you already have: [Keycloak](https://www.keycloak.org/), Microsoft [Entra ID](https://www.microsoft.com/en-us/security/business/identity-access/microsoft-entra-id),
[Auth0](https://auth0.com/) or any other OpenID Connect provider, Onyxia [connects to it](https://docs.onyxia.sh/admin-doc/openid-connect-configuration).  
From that single login, Onyxia obtains on their behalf the access to everything else: temporary S3 credentials for their data, their secrets in Vault, their API token for Open WebUI.
All of it is injected in the services they start, nobody copies a key by hand.`
    },
    Testimonials: {
        title: "They have an Onyxia Datalab",
        "Review slide insee description": `True innovation is making something almost impossible simple.  
This is the very essence of Onyxia, which makes it possible for a wide range of people to set up sophisticated data science
environments on demand.  
I am extremely proud that [INSEE](https://www.insee.fr/en) initiated the development of this software and continues
to be a major contributor, but also excited that a community is coming together to collectively enrich its features.`,
        "Review slide insee signature": "Jean-Séverin Lair,  of INSEE",
        "Review slide Mercator description": `[Mercator Ocean International](https://www.mercator-ocean.eu/) is a non-profit organisation providing ocean science-based
services of general interest focused on the conservation and the sustainable use of the ocean and marine resources. Onyxia datalab
allows ocean forecasters to easily create their own analysis environment by facilitating access to a large panel of on-demand services.
Thus enabling further development of models and data products towards emerging digital twins of the ocean.`,
        "Review slide Mercator signature":
            "Chloé Delpont Ramat, Full Stack Dev @ Mercator Ocean International",
        "Review slide Statistic Norway description": `[Statistics Norway](https://www.ssb.no/en) is thrilled to integrate Onyxia as a key component in our Data platform.
Onyxia's capabilities align well with our mission and add substantial value to our data operations. We wholeheartedly endorse Onyxia and offer our full support for its promotion.`,
        "Review slide Statistic Norway signature":
            "Statistics Norway, the national statistical institute of Norway",
        "Review slide ExpertiseFrance description": `The datafid project, implemented by [Expertise France, deployed Onyxia](https://www.expertisefrance.fr/en/our-projects)
to provide a datalab for the data scientists of the General Directorates of Taxes and Customs of four West African countries.
The tool allows these administrations to practice manipulating their data to better understand and value it.`,
        "Review slide ExpertiseFrance signature":
            "Expertise France, the French agency for international technical expertise",
        "Review slide Genes description": `Onyxia is a major asset for [the National Schools of Economics and Statistics Group (GENES)](https://www.groupe-genes.fr) in the field of data science.  
Beyond simply facilitating access to modern data processing tools, Onyxia actively promotes best practices in data processing and programming, encouraging reproducibility of results.  
For students, Onyxia is a unique self-training opportunity. With its intuitive interface, students can explore, experiment, and deepen their skills in real-time, while adapting to current professional world standards.`,
        "Review slide Genes signature":
            "National Schools of Economics and Statistics Group (GENES)",
        "Review slide UN description": `The United Nations Global Platform for Official Statistics is an initiative of the Statistics Division of the United Nations Department of Economic and Social Affairs.

[United Nations Global Platform for Official Statistics](https://www.officialstatistics.org/)`,
        "Review slide Bercy description": `Nubonyxia is the secure data science platform built by the Bercy Hub, within the General Secretariat of the French Ministries for the Economy and Finance.  
It runs Onyxia on Nubo, the cloud of the Directorate General of Public Finances (DGFiP), and gives the State administrations connected to the interministerial network (RIE) a collaborative environment suited to sensitive data.

[Onyxia / NubOnyxia on numerique.gouv.fr](https://www.numerique.gouv.fr/numerique-etat/directions-du-numerique/%C3%A9conomie/)`
    },
    Highlights: {
        "bp title 1": "We are not trying to lock you in, we are trying to free you out.",
        "bp description 1": `Onyxia makes it very transparent what are the command executed on the
cluster on the behalf of the user. We are looking to build trust and
understanding in the underlying technologies.`,
        "bp title 2": "S3 file explorer",
        "bp description 2": `Onyxia enables to drag and drop files to be uploaded on S3. The files
are then readily accessible within the services.`,
        "bp title 3": "[HashiCorp Vault](https://www.vaultproject.io) integration",
        "bp description 3": `Onyxia provides a safe storage space for storing critical information like API keys.  
Theses sensitive information are injected in the services under the form of environment variables.`,
        "bp title 4": "Apply your own branding",
        "bp description 4": `Onyxia offers extensive customization options.  
Modify the theme, header links, and logo without touching Onyxia's source code—simply by [adjusting your instance settings](https://docs.onyxia.sh/admin-doc/theme).`,
        "bp title 5": "Great for education",
        "bp description 5": `Prepare an environment once, with a Git repository and an init script, and share it as a link.  
Each student who opens it gets the same service, started in their own namespace: no time is lost on setup.
It is how training catalogs such as [this one](https://www.sspcloud.fr/catalog) are built.`,
        "bp title 6": "Technology agnostic",
        "bp description 6": `By making the choice of Onyxia you aren't gambling on one specific stack being the future of Data science.  
Onyxia lets you leverage any technology as long as it is cloud native (containerized, using HTTP).`
    }
};
