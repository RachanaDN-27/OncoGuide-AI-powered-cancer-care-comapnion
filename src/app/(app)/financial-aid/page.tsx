
import { PageHeader } from "@/components/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Banknote,
  Building,
  HeartHandshake,
  Lightbulb,
  ShieldCheck,
  Umbrella,
} from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import Link from "next/link";

const financialResources = [
  {
    title: "Government Schemes",
    icon: <Building className="h-8 w-8 text-primary" />,
    description:
      "Explore central and state government health schemes that provide financial coverage for cancer treatment. Many programs offer significant subsidies or free care.",
    link: "https://www.india.gov.in/spotlight/ayushman-bharat-national-health-protection-mission",
    linkText: "Learn about Ayushman Bharat",
  },
  {
    title: "NGOs & Charities",
    icon: <HeartHandshake className="h-8 w-8 text-primary" />,
    description:
      "Connect with non-profit organizations and trusts dedicated to helping cancer patients with treatment costs, accommodation, and nutritional support.",
    link: "https://www.indiancancersociety.org/",
    linkText: "Visit Indian Cancer Society",
  },
  {
    title: "Insurance Navigation",
    icon: <Umbrella className="h-8 w-8 text-primary" />,
    description:
      "Get help understanding your insurance policy, maximizing your claims, and finding hospitals that are part of your network to minimize out-of-pocket expenses.",
    link: "#",
    linkText: "Find an Insurance Advisor (Coming Soon)",
  },
];

const costSavingTips = [
    "Ask your doctor about generic drug alternatives, which are often much cheaper than brand-name versions.",
    "Inquire about payment plans or installment options with the hospital's billing department.",
    "Seek a second opinion to confirm the most cost-effective and clinically appropriate treatment plan.",
    "Maintain detailed records of all medical expenses for insurance claims and tax purposes.",
    "Check if you are eligible for any clinical trials, which may cover the cost of treatment."
];

export default function FinancialAidPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8">
      <PageHeader
        title="Financial Assistance & Cost Savings"
        description="Resources and strategies to help manage the cost of cancer treatment."
      />

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">
                Financial Aid Programs
              </CardTitle>
              <CardDescription>
                Organizations and schemes that can provide financial support.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6 sm:grid-cols-2">
              {financialResources.map((resource) => (
                <Card key={resource.title}>
                  <CardHeader className="flex flex-row items-center gap-4">
                    <div className="p-3 bg-accent rounded-full">{resource.icon}</div>
                    <CardTitle className="font-headline">{resource.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-muted-foreground text-sm">
                      {resource.description}
                    </p>
                    <Link
                      href={resource.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-primary hover:underline"
                    >
                      {resource.linkText}
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">
                B2B Hospital Partnerships & Programs
              </CardTitle>
              <CardDescription>
                Empowering you to ask the right questions. Some hospitals reduce costs through partnerships.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
                <p>
                    Hospitals often form business-to-business (B2B) relationships with pharmaceutical companies, equipment suppliers, and research institutions. These partnerships can sometimes translate into cost-saving opportunities for patients.
                </p>
                <h4 className="font-semibold text-foreground">What to Ask Your Hospital:</h4>
                 <ul className="list-disc list-inside space-y-2">
                    <li>"Does this hospital have any special programs or partnerships that could reduce the cost of my prescribed treatment?"</li>
                    <li>"Are there any ongoing clinical trials or research studies I might be eligible for?"</li>
                    <li>"Is there a preferred pharmacy or supplier associated with the hospital that offers discounted rates?"</li>
                </ul>
                <p className="text-sm italic">
                    Understanding these B2B dynamics can help you unlock more affordable care options.
                </p>
            </CardContent>
          </Card>

        </div>

        <div className="lg:col-span-1">
          <Card className="sticky top-20">
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2">
                <Lightbulb className="text-primary" />
                Cost-Saving Tips
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-3">
                {costSavingTips.map((tip, index) => (
                    <li key={index} className="flex items-start gap-3">
                        <ShieldCheck className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <p className="text-sm text-muted-foreground">{tip}</p>
                    </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
       <Alert variant="destructive" className="max-w-4xl mx-auto">
          <Banknote className="h-4 w-4" />
          <AlertTitle>Disclaimer</AlertTitle>
          <AlertDescription>
            The information provided here is for guidance only. Please verify all details with the respective organizations and consult with a financial advisor.
          </AlertDescription>
        </Alert>
    </div>
  );
}
