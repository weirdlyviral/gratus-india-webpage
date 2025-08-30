"use client";

import { useState } from "react";
import { Product } from "@/types";
import { cn } from "@/lib/utils";
import { 
  Gauge, 
  Ruler, 
  Wrench, 
  Zap, 
  Snowflake,
  Settings,
  ChevronDown,
  ChevronRight,
  Search,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface SpecificationTabsProps {
  product: Product;
  className?: string;
}

interface SpecGroup {
  id: string;
  title: string;
  icon: React.ReactNode;
  specs: Array<{
    key: string;
    value: string;
    unit?: string;
  }>;
}

export default function SpecificationTabs({ product, className }: SpecificationTabsProps) {
  const [activeTab, setActiveTab] = useState<string>("performance");
  const [expandedMobile, setExpandedMobile] = useState<string | null>("performance");
  const [searchTerm, setSearchTerm] = useState("");
  const [showSearch, setShowSearch] = useState(false);

  // Build specification groups
  const specGroups: SpecGroup[] = [
    // Performance Specifications
    {
      id: "performance",
      title: "Performance",
      icon: <Gauge className="w-5 h-5" />,
      specs: [
        ...(product.performanceSpecs || []).map(spec => ({
          key: spec.key,
          value: spec.value
        }))
      ]
    },

    // Physical & Design Specifications
    {
      id: "design",
      title: "Design & Dimensions",
      icon: <Ruler className="w-5 h-5" />,
      specs: [
        ...(product.dimensions ? [
          { key: "Height", value: `${product.dimensions.height} ${product.dimensions.unit}` },
          { key: "Width", value: `${product.dimensions.width} ${product.dimensions.unit}` },
          { key: "Depth", value: `${product.dimensions.depth} ${product.dimensions.unit}` },
        ] : []),
        ...(product.designSpecs || []).map(spec => ({
          key: spec.key,
          value: spec.value
        }))
      ]
    },

    // Power & Electrical
    {
      id: "electrical",
      title: "Electrical",
      icon: <Zap className="w-5 h-5" />,
      specs: [
        ...(product.powerConsumption ? [
          { key: "Rated Power", value: `${product.powerConsumption.rated} W` },
          { key: "Maximum Power", value: `${product.powerConsumption.maximum} W` },
          { key: "Voltage", value: product.powerConsumption.voltage }
        ] : []),
        // Add electrical specs from existing specs array
        ...product.specs.filter(spec => 
          spec.key.toLowerCase().includes('power') || 
          spec.key.toLowerCase().includes('voltage') ||
          spec.key.toLowerCase().includes('current') ||
          spec.key.toLowerCase().includes('frequency')
        ).map(spec => ({
          key: spec.key,
          value: spec.value
        }))
      ]
    },

    // Installation & Requirements
    {
      id: "installation",
      title: "Installation",
      icon: <Wrench className="w-5 h-5" />,
      specs: [
        ...(product.installationSpecs || []).map(spec => ({
          key: spec.key,
          value: spec.value
        })),
        // Add installation-related specs from existing specs array
        ...product.specs.filter(spec => 
          spec.key.toLowerCase().includes('installation') || 
          spec.key.toLowerCase().includes('mounting') ||
          spec.key.toLowerCase().includes('clearance') ||
          spec.key.toLowerCase().includes('pipe')
        ).map(spec => ({
          key: spec.key,
          value: spec.value
        }))
      ]
    },

    // Additional/General Specs
    {
      id: "general",
      title: "Additional Features",
      icon: <Settings className="w-5 h-5" />,
      specs: [
        // All remaining specs that don't fit in other categories
        ...product.specs.filter(spec => 
          !spec.key.toLowerCase().includes('power') && 
          !spec.key.toLowerCase().includes('voltage') &&
          !spec.key.toLowerCase().includes('current') &&
          !spec.key.toLowerCase().includes('frequency') &&
          !spec.key.toLowerCase().includes('installation') &&
          !spec.key.toLowerCase().includes('mounting') &&
          !spec.key.toLowerCase().includes('clearance') &&
          !spec.key.toLowerCase().includes('pipe')
        ).map(spec => ({
          key: spec.key,
          value: spec.value
        }))
      ]
    }
  ].filter(group => group.specs.length > 0); // Only show groups with specs

  // Filter specs based on search term
  const filteredSpecGroups = specGroups.map(group => ({
    ...group,
    specs: group.specs.filter(spec => 
      searchTerm === "" || 
      spec.key.toLowerCase().includes(searchTerm.toLowerCase()) ||
      spec.value.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(group => group.specs.length > 0);

  const allSpecs = specGroups.flatMap(group => group.specs);
  const totalSpecs = allSpecs.length;

  if (specGroups.length === 0) return null;

  return (
    <div className={cn("bg-white rounded-2xl border border-gray-200", className)}>
      <div className="p-6">
        {/* Header with Search */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-blue-100 p-2 rounded-lg">
              <Snowflake className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Technical Specifications</h2>
              <p className="text-sm text-gray-600">{totalSpecs} detailed specifications</p>
            </div>
          </div>
          
          {/* Search Toggle & Input */}
          <div className="flex items-center gap-2">
            {!showSearch ? (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowSearch(true)}
                className="flex items-center gap-2"
              >
                <Search className="w-4 h-4" />
                Search Specs
              </Button>
            ) : (
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search specifications..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none w-64"
                    autoFocus
                  />
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setShowSearch(false);
                    setSearchTerm("");
                  }}
                  className="p-2"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Desktop Tabs */}
        <div className="hidden md:block">
          {/* Tab Navigation - Hide if searching */}
          {searchTerm === "" && (
            <div className="flex flex-wrap gap-2 mb-6 border-b border-gray-200">
              {specGroups.map((group) => (
                <button
                  key={group.id}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 border-b-2",
                    activeTab === group.id
                      ? "bg-blue-50 text-blue-700 border-blue-600 font-semibold"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-50 border-transparent"
                  )}
                  onClick={() => setActiveTab(group.id)}
                >
                  {group.icon}
                  <span>{group.title}</span>
                  <span className="text-xs bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full">
                    {group.specs.length}
                  </span>
                </button>
              ))}
            </div>
          )}

          {/* Tab Content or Search Results */}
          <div className="grid gap-4">
            {searchTerm === "" ? (
              // Normal tab view
              filteredSpecGroups
                .filter(group => group.id === activeTab)
                .map((group) => (
                  <div key={group.id} className="space-y-3">
                    {group.specs.map((spec, index) => (
                      <div
                        key={index}
                        className="flex justify-between items-center py-3 px-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-all duration-200 group"
                      >
                        <span className="font-medium text-gray-800 group-hover:text-gray-900">{spec.key}</span>
                        <span className="text-gray-900 font-semibold">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                ))
            ) : (
              // Search results view - show all matching specs grouped
              <div className="space-y-6">
                {filteredSpecGroups.map((group) => (
                  group.specs.length > 0 && (
                    <div key={group.id}>
                      <div className="flex items-center gap-2 mb-3">
                        {group.icon}
                        <h3 className="font-semibold text-gray-900">{group.title}</h3>
                        <span className="text-xs bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full">
                          {group.specs.length} matches
                        </span>
                      </div>
                      <div className="space-y-2">
                        {group.specs.map((spec, index) => (
                          <div
                            key={index}
                            className="flex justify-between items-center py-3 px-4 bg-yellow-50 border border-yellow-200 rounded-lg hover:bg-yellow-100 transition-all duration-200"
                          >
                            <span className="font-medium text-gray-800">{spec.key}</span>
                            <span className="text-gray-900 font-semibold">{spec.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )
                ))}
                
                {filteredSpecGroups.every(group => group.specs.length === 0) && (
                  <div className="text-center py-8 text-gray-500">
                    <Search className="w-8 h-8 mx-auto mb-3 text-gray-300" />
                    <p>No specifications match your search</p>
                    <p className="text-sm">Try different keywords</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Mobile Accordion */}
        <div className="md:hidden space-y-3">
          {searchTerm === "" ? (
            // Normal accordion view
            filteredSpecGroups.map((group) => (
              <div key={group.id} className="border border-gray-200 rounded-lg overflow-hidden">
                <button
                  className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 transition-colors"
                  onClick={() => setExpandedMobile(
                    expandedMobile === group.id ? null : group.id
                  )}
                >
                  <div className="flex items-center gap-3">
                    {group.icon}
                    <span className="font-semibold text-gray-900">{group.title}</span>
                    <span className="text-xs bg-gray-200 text-gray-600 px-2 py-1 rounded-full">
                      {group.specs.length}
                    </span>
                  </div>
                  {expandedMobile === group.id ? (
                    <ChevronDown className="w-5 h-5 text-gray-500" />
                  ) : (
                    <ChevronRight className="w-5 h-5 text-gray-500" />
                  )}
                </button>
                
                {expandedMobile === group.id && (
                  <div className="p-4 border-t border-gray-200 bg-white space-y-3">
                    {group.specs.map((spec, index) => (
                      <div
                        key={index}
                        className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0"
                      >
                        <span className="text-sm font-medium text-gray-700">{spec.key}</span>
                        <span className="text-sm text-gray-900 font-semibold text-right">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))
          ) : (
            // Search results view - all expanded
            <div className="space-y-4">
              {filteredSpecGroups.map((group) => (
                group.specs.length > 0 && (
                  <div key={group.id} className="border border-yellow-200 bg-yellow-50 rounded-lg overflow-hidden">
                    <div className="p-4 border-b border-yellow-200">
                      <div className="flex items-center gap-2">
                        {group.icon}
                        <span className="font-semibold text-gray-900">{group.title}</span>
                        <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full">
                          {group.specs.length} matches
                        </span>
                      </div>
                    </div>
                    <div className="p-4 bg-white space-y-3">
                      {group.specs.map((spec, index) => (
                        <div
                          key={index}
                          className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0"
                        >
                          <span className="text-sm font-medium text-gray-700">{spec.key}</span>
                          <span className="text-sm text-gray-900 font-semibold text-right">{spec.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              ))}
              
              {filteredSpecGroups.every(group => group.specs.length === 0) && (
                <div className="text-center py-8 text-gray-500">
                  <Search className="w-8 h-8 mx-auto mb-3 text-gray-300" />
                  <p>No specifications match your search</p>
                  <p className="text-sm">Try different keywords</p>
                </div>
              )}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}