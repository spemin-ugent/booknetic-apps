import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Copy, Loader2 } from "lucide-react";
import type { BusinessNameRequest, GeneratedName } from "@shared/schema";

const businessTypes = [
  { type: "Hair Salon", emoji: "💇‍♀️" },
  { type: "Therapist", emoji: "🧘‍♀️" },
  { type: "Life Coach", emoji: "🎯" },
  { type: "Personal Trainer", emoji: "💪" },
  { type: "Spa", emoji: "🌸" },
  { type: "Tutor", emoji: "📚" },
  { type: "Restaurant", emoji: "🍽️" },
  { type: "Clinic", emoji: "🏥" },
];

const tones = [
  { tone: "Elegant", emoji: "✨" },
  { tone: "Modern", emoji: "🔥" },
  { tone: "Trendy", emoji: "📈" },
  { tone: "Local", emoji: "🏠" },
  { tone: "Fun", emoji: "🎉" },
  { tone: "Luxury", emoji: "💎" },
  { tone: "Minimalist", emoji: "⚪" },
  { tone: "Professional", emoji: "👔" },
  { tone: "Creative", emoji: "🎨" },
  { tone: "Wellness", emoji: "🌿" },
];

export default function Home() {
  const [selectedBusinessType, setSelectedBusinessType] = useState<string>("");
  const [selectedTone, setSelectedTone] = useState<string>("");
  const [keyword, setKeyword] = useState<string>("");
  const [generatedNames, setGeneratedNames] = useState<GeneratedName[]>([]);
  const { toast } = useToast();

  const generateNamesMutation = useMutation({
    mutationFn: async (data: BusinessNameRequest) => {
      const response = await apiRequest("POST", "/api/generate-names", data);
      return response.json();
    },
    onSuccess: (data) => {
      if (data.success && data.names) {
        setGeneratedNames(data.names);
      } else {
        throw new Error(data.error || "Failed to generate names");
      }
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to generate business names. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedBusinessType || !selectedTone) {
      toast({
        title: "Missing Information",
        description: "Please select a business type and tone before generating names.",
        variant: "destructive",
      });
      return;
    }

    generateNamesMutation.mutate({
      businessType: selectedBusinessType,
      tone: selectedTone,
      keyword: keyword || undefined,
    });
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast({
        title: "Copied!",
        description: "Name copied to clipboard!",
      });
    } catch {
      toast({
        title: "Copy failed",
        description: "Could not copy to clipboard",
        variant: "destructive",
      });
    }
  };

  const handleGenerateMore = () => {
    if (selectedBusinessType && selectedTone) {
      generateNamesMutation.mutate({
        businessType: selectedBusinessType,
        tone: selectedTone,
        keyword: keyword || undefined,
      });
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center">
            <h1 className="text-3xl sm:text-4xl font-bold text-neutral-900 mb-2">
              ✨ Business Name Generator
            </h1>
            <p className="text-lg text-neutral-500 max-w-2xl mx-auto">
              Naming your business just got easier. Generate unique, memorable names for your salon, coaching practice, or studio in seconds.
            </p>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Generator Form */}
        <div className="max-w-4xl mx-auto mb-12">
          <Card className="bg-white rounded-2xl shadow-lg border border-neutral-200">
            <CardContent className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Business Type Selection */}
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-3">
                    What type of business are you starting?
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                    {businessTypes.map(({ type, emoji }) => (
                      <Button
                        key={type}
                        type="button"
                        variant={selectedBusinessType === type ? "default" : "outline"}
                        className={`px-4 py-3 rounded-xl border-2 transition-all duration-200 text-sm font-medium h-auto ${
                          selectedBusinessType === type
                            ? "bg-primary text-white border-primary"
                            : "border-neutral-200 text-neutral-700 hover:border-primary hover:bg-primary hover:text-white"
                        }`}
                        onClick={() => setSelectedBusinessType(type)}
                      >
                        {emoji} {type}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Tone Selection */}
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-3">
                    What tone best describes your brand?
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                    {tones.map(({ tone, emoji }) => (
                      <Button
                        key={tone}
                        type="button"
                        variant={selectedTone === tone ? "secondary" : "outline"}
                        className={`px-4 py-3 rounded-xl border-2 transition-all duration-200 text-sm font-medium h-auto ${
                          selectedTone === tone
                            ? "bg-secondary text-white border-secondary"
                            : "border-neutral-200 text-neutral-700 hover:border-secondary hover:bg-secondary hover:text-white"
                        }`}
                        onClick={() => setSelectedTone(tone)}
                      >
                        {emoji} {tone}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Optional Keyword Input */}
                <div>
                  <label htmlFor="keyword" className="block text-sm font-medium text-neutral-700 mb-2">
                    Optional: Add a keyword or theme (e.g., "zen", "growth", "swift")
                  </label>
                  <Input
                    id="keyword"
                    type="text"
                    placeholder="Enter a keyword or theme..."
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-neutral-200 rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-200"
                  />
                </div>

                {/* Generate Button */}
                <div className="text-center pt-4">
                  <Button
                    type="submit"
                    disabled={generateNamesMutation.isPending}
                    className="gradient-primary text-white font-semibold py-4 px-8 rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    {generateNamesMutation.isPending ? (
                      <div className="flex items-center justify-center">
                        <Loader2 className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" />
                        Generating...
                      </div>
                    ) : (
                      "✨ Generate Names"
                    )}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Results Section */}
        {generatedNames.length > 0 && (
          <div>
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-neutral-900 mb-2">Your Business Name Ideas</h2>
              <p className="text-neutral-500">Click any name to copy it to your clipboard</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {generatedNames.map((nameObj, index) => (
                <Card
                  key={index}
                  className="bg-white rounded-2xl shadow-lg border border-neutral-200 hover:shadow-xl transition-all duration-300 cursor-pointer"
                  onClick={() => copyToClipboard(nameObj.name)}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-xl font-semibold text-neutral-900">{nameObj.name}</h3>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-neutral-400 hover:text-primary transition-colors duration-200 p-1"
                        onClick={(e) => {
                          e.stopPropagation();
                          copyToClipboard(nameObj.name);
                        }}
                      >
                        <Copy className="w-5 h-5" />
                      </Button>
                    </div>
                    <p className="text-sm text-neutral-500">{nameObj.tagline}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Generate More Button */}
            <div className="text-center">
              <Button
                onClick={handleGenerateMore}
                disabled={generateNamesMutation.isPending}
                variant="outline"
                className="bg-white text-primary border-2 border-primary font-semibold py-3 px-6 rounded-xl hover:bg-primary hover:text-white transition-all duration-200"
              >
                🔄 Generate More Names
              </Button>
            </div>
          </div>
        )}

        {/* Call to Action Section */}
        <div className="mt-16 gradient-primary rounded-2xl p-8 text-center text-white">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Found the perfect name for your business?</h2>
          <p className="text-lg opacity-90">Use these AI-generated suggestions to kickstart your entrepreneurial journey. Remember to verify availability and trademark status before finalizing your choice.</p>
        </div>
      </main>
    </div>
  );
}
