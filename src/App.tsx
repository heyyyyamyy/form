/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  UploadCloud,
  User,
  Mail,
  Phone,
  Briefcase,
  IndianRupee,
  Calendar,
  Building2,
  CheckCircle2,
  Linkedin,
  Globe,
  FileText
} from 'lucide-react';

export default function App() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [file, setFile] = useState<File | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-8 rounded-xl shadow-xl max-w-md w-full text-center border-t-4 border-yellow-500"
        >
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-6">
            <CheckCircle2 className="h-8 w-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Application Submitted!</h2>
          <p className="text-gray-600 mb-6">
            Thank you for applying to Kiewit Corporation. Our talent acquisition team will review your profile and get back to you shortly.
          </p>
          <button 
            onClick={() => setIsSubmitted(false)}
            className="w-full bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-semibold py-3 px-4 rounded-lg transition-colors focus:ring-4 focus:ring-yellow-500/20 outline-none"
          >
            Submit Another Application
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-3xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center space-x-3 mb-4">
            {/* Kiewit Mock Logo */}
            <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center text-gray-900 font-bold text-2xl tracking-tighter">
              K
            </div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Kiewit Corporation</h1>
          </div>
          <p className="text-lg text-gray-600">Join our engineering and construction team</p>
        </div>

        {/* Form Container */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100"
        >
          {/* Top border accent */}
          <div className="h-2 w-full bg-yellow-500"></div>
          
          <form onSubmit={handleSubmit} className="p-8 sm:p-10">
            <div className="space-y-8">
              
              {/* Section 1: Personal Information */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center border-b pb-2">
                  <User className="w-5 h-5 mr-2 text-yellow-600" />
                  Personal Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <User className="h-4 w-4 text-gray-400" />
                      </div>
                      <input type="text" id="fullName" required className="pl-10 w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-yellow-500 focus:border-yellow-500 block p-2.5 outline-none transition-colors" placeholder="John Doe" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Mail className="h-4 w-4 text-gray-400" />
                      </div>
                      <input type="email" id="email" required className="pl-10 w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-yellow-500 focus:border-yellow-500 block p-2.5 outline-none transition-colors" placeholder="john@example.com" />
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Phone className="h-4 w-4 text-gray-400" />
                      </div>
                      <input type="tel" id="phone" required className="pl-10 w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-yellow-500 focus:border-yellow-500 block p-2.5 outline-none transition-colors" placeholder="+1 (555) 000-0000" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 2: Professional Details */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center border-b pb-2">
                  <Briefcase className="w-5 h-5 mr-2 text-yellow-600" />
                  Professional Details
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1">Current Company *</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Building2 className="h-4 w-4 text-gray-400" />
                      </div>
                      <input type="text" id="company" required className="pl-10 w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-yellow-500 focus:border-yellow-500 block p-2.5 outline-none transition-colors" placeholder="Acme Corp" />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="experience" className="block text-sm font-medium text-gray-700 mb-1">Years of Relevant Experience *</label>
                    <div className="relative">
                      <select id="experience" required className="w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-yellow-500 focus:border-yellow-500 block p-2.5 outline-none transition-colors appearance-none">
                        <option value="">Select experience</option>
                        <option value="0-1">0-1 Years</option>
                        <option value="1-3">1-3 Years</option>
                        <option value="3-5">3-5 Years</option>
                        <option value="5-7">5-7 Years</option>
                        <option value="7-10">7-10 Years</option>
                        <option value="10+">10+ Years</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="notice" className="block text-sm font-medium text-gray-700 mb-1">Notice Period *</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Calendar className="h-4 w-4 text-gray-400" />
                      </div>
                      <select id="notice" required className="pl-10 w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-yellow-500 focus:border-yellow-500 block p-2.5 outline-none transition-colors appearance-none">
                        <option value="">Select notice period</option>
                        <option value="Immediate">Immediate / Serving Notice</option>
                        <option value="15 Days">15 Days</option>
                        <option value="30 Days">30 Days</option>
                        <option value="45 Days">45 Days</option>
                        <option value="60 Days">60 Days</option>
                        <option value="90 Days">90 Days</option>
                      </select>
                       <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-500">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 3: Compensation */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center border-b pb-2">
                  <IndianRupee className="w-5 h-5 mr-2 text-yellow-600" />
                  Compensation Details
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="currentCtc" className="block text-sm font-medium text-gray-700 mb-1">Current CTC *</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <IndianRupee className="h-4 w-4 text-gray-400" />
                      </div>
                      <input type="text" id="currentCtc" required className="pl-10 w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-yellow-500 focus:border-yellow-500 block p-2.5 outline-none transition-colors" placeholder="e.g. ₹15 LPA" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="expectedCtc" className="block text-sm font-medium text-gray-700 mb-1">Expected CTC *</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <IndianRupee className="h-4 w-4 text-gray-400" />
                      </div>
                      <input type="text" id="expectedCtc" required className="pl-10 w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-yellow-500 focus:border-yellow-500 block p-2.5 outline-none transition-colors" placeholder="e.g. ₹20 LPA" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 4: Resume & Additional Details */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center border-b pb-2">
                  <UploadCloud className="w-5 h-5 mr-2 text-yellow-600" />
                  Resume & Additional Details
                </h3>
                
                <div className="space-y-6">
                  {/* Resume Upload */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Resume / CV *</label>
                    <div className="mt-2 flex justify-center rounded-xl border border-dashed border-gray-300 px-6 py-10 bg-gray-50 hover:bg-gray-100 transition-colors">
                      <div className="text-center">
                        <UploadCloud className="mx-auto h-12 w-12 text-gray-400" aria-hidden="true" />
                        <div className="mt-4 flex text-sm leading-6 text-gray-600 justify-center">
                          <label
                            htmlFor="resume"
                            className="relative cursor-pointer rounded-md font-semibold text-yellow-600 focus-within:outline-none focus-within:ring-2 focus-within:ring-yellow-500 focus-within:ring-offset-2 hover:text-yellow-500"
                          >
                            <span>Upload a file</span>
                            <input id="resume" name="resume" type="file" className="sr-only" accept=".pdf,.doc,.docx" required onChange={handleFileChange} />
                          </label>
                          <p className="pl-1">or drag and drop</p>
                        </div>
                        <p className="text-xs leading-5 text-gray-500 mt-2">PDF, DOC, DOCX up to 10MB</p>
                        {file && (
                          <p className="mt-4 text-sm font-medium text-gray-900 bg-yellow-100 px-3 py-1 rounded-full inline-block">
                            Selected: {file.name}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Portfolio & LinkedIn */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="linkedin" className="block text-sm font-medium text-gray-700 mb-1">LinkedIn Profile</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <Linkedin className="h-4 w-4 text-gray-400" />
                        </div>
                        <input type="url" id="linkedin" className="pl-10 w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-yellow-500 focus:border-yellow-500 block p-2.5 outline-none transition-colors" placeholder="https://linkedin.com/in/..." />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="portfolio" className="block text-sm font-medium text-gray-700 mb-1">Portfolio / Website</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                          <Globe className="h-4 w-4 text-gray-400" />
                        </div>
                        <input type="url" id="portfolio" className="pl-10 w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-yellow-500 focus:border-yellow-500 block p-2.5 outline-none transition-colors" placeholder="https://..." />
                      </div>
                    </div>
                  </div>

                  {/* Cover Letter */}
                  <div>
                    <label htmlFor="coverLetter" className="block text-sm font-medium text-gray-700 mb-1">Cover Letter / Note</label>
                    <div className="relative">
                      <div className="absolute top-3 left-3 pointer-events-none">
                        <FileText className="h-4 w-4 text-gray-400" />
                      </div>
                      <textarea id="coverLetter" rows={4} className="pl-10 w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-yellow-500 focus:border-yellow-500 block p-2.5 outline-none transition-colors" placeholder="Tell us why you're a great fit for Kiewit..."></textarea>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Submit Button */}
            <div className="mt-10">
              <button
                type="submit"
                className="w-full bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold py-3 px-8 rounded-lg shadow-sm transition-all focus:outline-none focus:ring-4 focus:ring-yellow-500/30 active:scale-[0.98] text-lg"
              >
                Submit Application
              </button>
            </div>
            
          </form>
        </motion.div>
        
        {/* Footer */}
        <p className="text-center text-sm text-gray-500 mt-8">
          By submitting this form, you acknowledge that Kiewit Corporation will process your data for recruitment purposes.
        </p>
      </div>
    </div>
  );
}
