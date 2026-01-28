"use client";

import type React from "react";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Send, CheckCircle, Upload, X, ArrowRight } from "lucide-react";

export function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoading(false);
    setIsSubmitted(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
    }
  };

  const removeFile = () => {
    setFileName(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <section id="apply" className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
            Get Started
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Apply Now
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Fill out the form below to apply for handwriting work with Global Publication.
          </p>
        </div>

        <div className="mt-12 rounded-2xl border border-border bg-card p-8 sm:p-12">
          {isSubmitted ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <CheckCircle className="h-10 w-10" />
              </div>
              <h3 className="mt-6 text-2xl font-semibold text-foreground">
                Application Submitted!
              </h3>
              <p className="mt-4 max-w-md text-muted-foreground">
                Thank you for your interest. We will review your application
                and contact you within 24-48 hours.
              </p>
              <Button
                className="mt-8 rounded-full px-8 bg-transparent"
                variant="outline"
                onClick={() => {
                  setIsSubmitted(false);
                  setFileName(null);
                }}
              >
                Submit Another Application
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="fullName" className="text-sm font-medium">
                  Full Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="fullName"
                  placeholder="Enter your full name"
                  required
                  className="h-12 rounded-xl border-border bg-background px-4"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium">
                  Email Address <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  required
                  className="h-12 rounded-xl border-border bg-background px-4"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="handwriting" className="text-sm font-medium">
                  Sample Handwriting Upload{" "}
                  <span className="text-muted-foreground font-normal">(Optional)</span>
                </Label>
                <div className="relative">
                  <input
                    ref={fileInputRef}
                    id="handwriting"
                    type="file"
                    accept="image/*,.pdf"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  {fileName ? (
                    <div className="flex items-center justify-between rounded-xl border border-border bg-muted p-4">
                      <span className="truncate text-sm text-foreground">
                        {fileName}
                      </span>
                      <button
                        type="button"
                        onClick={removeFile}
                        className="ml-2 rounded-full p-1.5 text-muted-foreground hover:bg-background hover:text-foreground transition-colors"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="flex w-full items-center justify-center gap-3 rounded-xl border-2 border-dashed border-border bg-background p-8 text-muted-foreground transition-all hover:border-foreground/30 hover:text-foreground"
                    >
                      <Upload className="h-5 w-5" />
                      <span>Click to upload your handwriting sample</span>
                    </button>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">
                  Upload a clear photo of your handwriting (JPG, PNG, or PDF)
                </p>
              </div>

              <Button 
                type="submit" 
                className="w-full h-12 rounded-xl text-base" 
                disabled={isLoading}
              >
                {isLoading ? (
                  "Submitting..."
                ) : (
                  <>
                    Apply for Handwriting Work
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
