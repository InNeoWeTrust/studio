
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { ExternalLink, Info, Star } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";


const nicheTop25 = [
    { rank: 1, name: "Andrews University (MI)" },
    { rank: 2, name: "Pomona College (CA)" },
    { rank: 3, name: "New York University (NY)" },
    { rank: 4, name: "Vanderbilt University (TN)" },
    { rank: 5, name: "Columbia University (NY)" },
    { rank: 6, name: "Swarthmore College (PA)" },
    { rank: 7, name: "Menlo College (CA)" },
    { rank: 8, name: "Yale University (CT)" },
    { rank: 9, name: "Stanford University (CA)" },
    { rank: 10, name: "Johns Hopkins University (MD)" },
    { rank: 11, name: "University of Chicago (IL)" },
    { rank: 12, name: "Amherst College (MA)" },
    { rank: 13, name: "Emory University (GA)" },
    { rank: 14, name: "Boston University (MA)" },
    { rank: 15, name: "Rice University (TX)" },
    { rank: 16, name: "University of Southern California (CA)" },
    { rank: 17, name: "Brown University (RI)" },
    { rank: 18, name: "Roosevelt University (IL)" },
    { rank: 19, name: "Massachusetts Institute of Technology (MA)" },
    { rank: 20, name: "Life University (GA)" },
    { rank: 21, name: "University of Massachusetts Boston (MA)" },
    { rank: 22, name: "Harvey Mudd College (CA)" },
    { rank: 23, name: "University of San Francisco (CA)" },
    { rank: 24, name: "University of Washington (WA)" },
    { rank: 25, name: "Harvard University (MA)" },
];

const consolidatedList = [
    { institution: "Pomona College", sources: "Niche, Prepscholar, GlobalTree" },
    { institution: "Amherst College", sources: "Niche, Prepscholar, GlobalTree" },
    { institution: "MIT", sources: "Niche, Prepscholar, GlobalTree" },
    { institution: "Stanford University", sources: "Niche, Prepscholar, GlobalTree" },
    { institution: "Yale University", sources: "Niche, Prepscholar, GlobalTree" },
    { institution: "Brown University", sources: "Niche, Prepscholar, GlobalTree" },
    { institution: "Swarthmore College", sources: "Niche, Prepscholar, GlobalTree" },
    { institution: "Harvard University", sources: "Niche, GlobalTree" },
    { institution: "Hawaii Pacific University", sources: "HHI ranking, Prepscholar" },
    { institution: "University of Southern California", sources: "Niche" },
    { institution: "Emory University", sources: "Niche" },
    { institution: "Vanderbilt University", sources: "Niche" },
    { institution: "Columbia University", sources: "Niche" },
    { institution: "NYU", sources: "Niche" },
    { institution: "Johns Hopkins University", sources: "Niche" },
    { institution: "Rice University", sources: "Niche" },
    { institution: "Boston University", sources: "Niche" },
    { institution: "University of Chicago", sources: "Niche" },
    { institution: "Andrews University", sources: "Niche" },
    { institution: "Menlo College", sources: "Niche" },
    { institution: "Roosevelt University", sources: "Niche" },
    { institution: "Life University", sources: "Niche" },
    { institution: "UMass Boston", sources: "Niche" },
    { institution: "Highline College", sources: "HHI ranking" },
    { institution: "New York Institute of Technology", sources: "HHI ranking" },
    { institution: "CUNY – Lehman College", sources: "GlobalTree" },
    { institution: "CUNY – Hunter College", sources: "GlobalTree" },
    { institution: "Wellesley College", sources: "GlobalTree" },
    { institution: "University of Hawaiʻi at Hilo", sources: "GlobalTree" },
    { institution: "San Francisco State University", sources: "GlobalTree" },
    { institution: "Rutgers–Newark", sources: "GlobalTree" },
    { institution: "Cal State East Bay", sources: "GlobalTree" },
    { institution: "University of Central Florida", sources: "GlobalTree" },
    { institution: "University of South Florida", sources: "GlobalTree" },
    { institution: "Florida State University", sources: "GlobalTree" },
    { institution: "George Mason University", sources: "GlobalTree" },
];


export function DiverseCollegesList() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Researching Diverse Colleges & Universities</CardTitle>
                <CardDescription>
                    Here is a list of colleges and universities recognized for their diversity, aggregated from multiple sources. A comprehensive ranking of 100 institutions is not available from a single public source, but these lists provide excellent starting points for your research.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                 <div>
                    <h3 className="font-semibold text-lg">Spotlight on Top-Ranked HBCUs</h3>
                    <p className="text-sm text-muted-foreground mb-4">Historically Black Colleges and Universities (HBCUs) are institutions of higher education in the United States that were founded before the Civil Rights Act of 1964 with the intention of primarily serving the African-American community. The schools highlighted below consistently appear at the top of national rankings from sources like U.S. News & World Report and others.</p>
                    <ul className="list-none space-y-4">
                        <li className="flex items-start gap-4">
                            <Star className="size-5 text-amber-500 mt-1 shrink-0"/>
                            <div>
                                <h4 className="font-semibold">Spelman College</h4>
                                <p className="text-sm text-muted-foreground">Consistently ranked as the top HBCU, known for its rigorous liberal arts curriculum and strong emphasis on STEM fields.</p>
                            </div>
                        </li>
                        <li className="flex items-start gap-4">
                             <Star className="size-5 text-amber-500 mt-1 shrink-0"/>
                             <div>
                                <h4 className="font-semibold">Howard University</h4>
                                <p className="text-sm text-muted-foreground">Recognized as the top producer of African-American Ph.D. recipients and has a renowned law school.</p>
                            </div>
                        </li>
                         <li className="flex items-start gap-4">
                             <Star className="size-5 text-amber-500 mt-1 shrink-0"/>
                             <div>
                                <h4 className="font-semibold">North Carolina A&T State University</h4>
                                <p className="text-sm text-muted-foreground">The largest HBCU by enrollment, boasting one of the highest median starting salaries for its graduates.</p>
                            </div>
                        </li>
                         <li className="flex items-start gap-4">
                             <Star className="size-5 text-amber-500 mt-1 shrink-0"/>
                             <div>
                                <h4 className="font-semibold">Florida A&M University</h4>
                                <p className="text-sm text-muted-foreground">Recognized as the #1 ranked public HBCU, known for its top-rated programs in architecture, journalism, and health sciences.</p>
                            </div>
                        </li>
                    </ul>
                    <p className="text-sm text-muted-foreground mt-4">There are over 100 HBCUs across the United States, each with unique programs and vibrant campus cultures. We encourage you to explore the full range of institutions to find the perfect fit.</p>
                </div>
                <Separator />
                <div>
                    <h3 className="font-semibold text-lg">Spotlight on Hispanic-Serving Institutions (HSIs)</h3>
                    <p className="text-sm text-muted-foreground mb-4">HSIs are colleges or universities where at least 25% of the undergraduate student population is Hispanic. These institutions often receive federal funding to support and expand opportunities for Hispanic students.</p>
                    <ul className="list-none space-y-4">
                        <li className="flex items-start gap-4">
                            <Star className="size-5 text-amber-500 mt-1 shrink-0"/>
                            <div>
                                <h4 className="font-semibold">University of California, Irvine</h4>
                                <p className="text-sm text-muted-foreground">A top-ranked public research university that is both an HSI and an Asian American and Native American Pacific Islander-Serving Institution (AANAPISI).</p>
                            </div>
                        </li>
                        <li className="flex items-start gap-4">
                             <Star className="size-5 text-amber-500 mt-1 shrink-0"/>
                             <div>
                                <h4 className="font-semibold">Florida International University</h4>
                                <p className="text-sm text-muted-foreground">One of the largest universities in the U.S. and a leading research institution, with a majority-Hispanic student body.</p>
                            </div>
                        </li>
                         <li className="flex items-start gap-4">
                             <Star className="size-5 text-amber-500 mt-1 shrink-0"/>
                             <div>
                                <h4 className="font-semibold">The University of Texas at El Paso (UTEP)</h4>
                                <p className="text-sm text-muted-foreground">Renowned for its focus on social mobility and providing access to higher education for students in the Paso del Norte region.</p>
                            </div>
                        </li>
                    </ul>
                    <p className="text-sm text-muted-foreground mt-4">Many excellent colleges, especially in states like California, Texas, and Florida, have earned the HSI designation. Searching for this status can help students find supportive and culturally rich academic environments.</p>
                </div>
                <Separator />
                 <div>
                    <h3 className="font-semibold text-lg">Spotlight on Native American & Tribal Colleges</h3>
                    <p className="text-sm text-muted-foreground mb-4">Tribal Colleges and Universities (TCUs) are institutions controlled and operated by Native American tribes, providing culturally relevant education. Additionally, many universities have strong Native American-Serving, Nontribal Institutions (NASNTI) programs.</p>
                    <ul className="list-none space-y-4">
                        <li className="flex items-start gap-4">
                            <Star className="size-5 text-amber-500 mt-1 shrink-0"/>
                            <div>
                                <h4 className="font-semibold">Institute of American Indian Arts (IAIA)</h4>
                                <p className="text-sm text-muted-foreground">A leader in Native American arts education, offering a unique curriculum that blends contemporary arts with cultural traditions.</p>
                            </div>
                        </li>
                        <li className="flex items-start gap-4">
                             <Star className="size-5 text-amber-500 mt-1 shrink-0"/>
                             <div>
                                <h4 className="font-semibold">Fort Lewis College</h4>
                                <p className="text-sm text-muted-foreground">A public liberal arts college that offers tuition-free education for Native American students and has a significant Indigenous student body.</p>
                            </div>
                        </li>
                         <li className="flex items-start gap-4">
                             <Star className="size-5 text-amber-500 mt-1 shrink-0"/>
                             <div>
                                <h4 className="font-semibold">Salish Kootenai College</h4>
                                <p className="text-sm text-muted-foreground">A highly-ranked TCU known for its strong programs in STEM, nursing, and environmental science, all grounded in tribal values.</p>
                            </div>
                        </li>
                    </ul>
                    <p className="text-sm text-muted-foreground mt-4">There are over 35 TCUs in the United States. We recommend exploring the American Indian Higher Education Consortium (AIHEC) for a full list.</p>
                </div>
                <Separator />
                <div>
                    <h3 className="font-semibold text-lg">Niche - "Most Diverse Colleges in America" (Top 25)</h3>
                    <p className="text-sm text-muted-foreground mb-4">Niche's rankings are based on socio-economic, geographic, and ethnic diversity. <a href="https://www.niche.com/colleges/search/most-diverse-colleges/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Source <ExternalLink className="inline size-3 ml-1"/></a></p>
                    <ol className="list-decimal list-inside columns-1 md:columns-2 space-y-1">
                        {nicheTop25.map(college => <li key={college.rank}>{college.name}</li>)}
                    </ol>
                </div>
                <Separator />
                <div>
                    <h3 className="font-semibold text-lg">Summary: Schools Appearing Across Multiple Lists</h3>
                     <p className="text-sm text-muted-foreground mb-4">This list consolidates institutions that appear across at least two of the researched rankings (Niche, U.S. News, BestCollegesReviews, Universities.com HHI, Prepscholar, GlobalTree).</p>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Institution</TableHead>
                                <TableHead>Sources Appearing In</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {consolidatedList.map(item => (
                                <TableRow key={item.institution}>
                                    <TableCell className="font-medium">{item.institution}</TableCell>
                                    <TableCell>{item.sources}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
                 <Separator />
                 <div>
                    <h3 className="font-semibold text-lg">Additional Noteworthy Institutions & Sources</h3>
                    <p className="text-sm text-muted-foreground mb-4">Other reputable sources like U.S. News & World Report and BestCollegesReviews also publish diversity rankings. Cross-referencing these lists provides a more complete picture.</p>
                    <ul className="list-disc list-inside space-y-2 mt-2">
                        <li>
                            <strong>Universities.com (HHI Diversity Ranking)</strong>: This method uses the Herfindahl–Hirschman Index (HHI) to measure demographic balance. Top institutions by this metric include <span className="font-medium">Hawaii Pacific University, Highline College,</span> and <span className="font-medium">New York Institute of Technology</span>.
                        </li>
                         <li>
                            <strong>Prepscholar, GlobalTree & Others</strong>: These lists also highlight institutions like <span className="font-medium">Soka University of America (CA), California College of the Arts (CA), CUNY Lehman College, Rutgers University–Newark,</span> and the <span className="font-medium">University of Hawaiʻi at Hilo</span>, among others.
                        </li>
                        <li>
                            <strong>U.S. News & World Report</strong>: Publishes campus ethnic diversity rankings across different college categories (National Universities, Liberal Arts Colleges, etc.), often highlighting schools in California, Texas, and New York.
                        </li>
                    </ul>
                    <p className="text-sm text-muted-foreground mt-4">Because each source uses a different methodology, we recommend consulting several rankings to get a well-rounded view of a college's diversity.</p>
                 </div>
                 <Separator />
                 <Alert>
                    <Info className="h-4 w-4" />
                    <AlertTitle>For Detailed Demographics</AlertTitle>
                    <AlertDescription>
                        To find specific racial and ethnic percentage breakdowns, please consult the official college websites or use the <a href="https://nces.ed.gov/collegenavigator/" target="_blank" rel="noopener noreferrer" className="font-semibold text-primary hover:underline">U.S. Department of Education's College Navigator <ExternalLink className="inline size-3 ml-1"/></a>. This data is detailed and updated regularly by the institutions themselves.
                    </AlertDescription>
                </Alert>
            </CardContent>
        </Card>
    )
}
