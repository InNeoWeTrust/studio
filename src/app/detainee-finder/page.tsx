
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Search, Shield, LifeBuoy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';

// Mock data to simulate API response
const MOCK_DETAINEE_RESULTS = [
  {
    id: '12345',
    name: 'John Doe',
    facility: 'Adelanto ICE Processing Center',
    location: 'Adelanto, CA',
  },
  {
    id: '67890',
    name: 'Johnny Appleseed',
    facility: 'Northwest ICE Processing Center',
    location: 'Tacoma, WA',
  }
];

export default function DetaineeFinderPage() {
  const [searchType, setSearchType] = useState('a-number');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setHasSearched(true);
    // Simulate API call
    setTimeout(() => {
      // In a real app, you would filter based on form input.
      // For this mock, we'll just return the pre-defined results.
      setSearchResults(MOCK_DETAINEE_RESULTS);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-screen bg-background">
      <header className="flex items-center justify-between p-4 border-b shrink-0 gap-4">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/">
              <ArrowLeft />
            </Link>
          </Button>
          <div className="flex items-center gap-3">
            <Shield className="size-8 text-primary" />
            <div>
              <h1 className="text-xl font-bold">Detainee Finder</h1>
              <p className="text-xs text-muted-foreground">Search public records safely.</p>
            </div>
          </div>
        </div>
        <Button variant="outline" asChild>
           <a href="#" target="_blank" rel="noopener noreferrer">
              <LifeBuoy className="mr-2" />
              Contact Legal Help
            </a>
        </Button>
      </header>

      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <Alert variant="default" className="bg-muted/50">
            <Shield className="h-4 w-4" />
            <AlertTitle>Important Disclaimer</AlertTitle>
            <AlertDescription>
              The information on this page is sourced directly from official U.S. government databases, including ICE and Federal Bureau of Prisons public records. Voz does not modify, add, or verify this data. Users are responsible for confirming all information with official legal or government representatives before taking any action. Use this tool responsibly and in compliance with all applicable laws.
            </AlertDescription>
          </Alert>

          <Card>
            <CardHeader>
              <CardTitle>Search for a Detainee</CardTitle>
              <CardDescription>
                Provide at least two pieces of information to search the public database. All queries are securely handled.
              </CardDescription>
            </CardHeader>
            <form onSubmit={handleSearch}>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                    <Label>Search Method</Label>
                     <Select value={searchType} onValueChange={setSearchType}>
                        <SelectTrigger>
                            <SelectValue placeholder="Select search method" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="a-number">Search by A-Number</SelectItem>
                            <SelectItem value="biographical">Search by Name & Country</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                
                {searchType === 'a-number' ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="a-number">A-Number (Alien Registration Number)</Label>
                      <Input id="a-number" placeholder="e.g., 123456789" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="country-of-birth">Country of Birth</Label>
                      <Input id="country-of-birth" placeholder="e.g., Mexico" required/>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div className="space-y-2">
                      <Label htmlFor="full-name">Full Name</Label>
                      <Input id="full-name" placeholder="First Last" required />
                    </div>
                     <div className="space-y-2">
                      <Label htmlFor="country-of-birth-bio">Country of Birth</Label>
                       <Input id="country-of-birth-bio" placeholder="e.g., Guatemala" required/>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="dob">Date of Birth</Label>
                      <Input id="dob" type="date" required/>
                    </div>
                  </div>
                )}
              </CardContent>
              <CardFooter>
                <Button type="submit" disabled={isLoading}>
                  <Search className="mr-2" />
                  {isLoading ? "Searching..." : "Search Records"}
                </Button>
              </CardFooter>
            </form>
          </Card>

          {hasSearched && (
            <div>
              <h2 className="text-2xl font-bold mb-4">Search Results</h2>
              <Separator className="mb-6"/>
              {isLoading ? (
                <div className="space-y-4">
                  <Skeleton className="h-24 w-full" />
                  <Skeleton className="h-24 w-full" />
                </div>
              ) : searchResults.length > 0 ? (
                <div className="space-y-4">
                  {searchResults.map((result) => (
                    <Card key={result.id}>
                      <CardContent className="p-6 grid grid-cols-3 items-center">
                        <div>
                          <p className="font-semibold">{result.name}</p>
                          <p className="text-sm text-muted-foreground">Detainee Name</p>
                        </div>
                         <div>
                          <p className="font-semibold">{result.facility}</p>
                          <p className="text-sm text-muted-foreground">{result.location}</p>
                        </div>
                        <div className="text-right">
                           <Button variant="secondary">View Details</Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16 text-muted-foreground">
                  <p>No records found matching your search criteria.</p>
                  <p className="text-sm mt-2">Please double-check the information or try a different search method.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
