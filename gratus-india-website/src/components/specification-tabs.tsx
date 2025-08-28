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
  ChevronRight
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

  if (specGroups.length === 0) return null;

  return (
    <div className={cn("bg-white rounded-2xl border border-gray-200", className)}>
      <div className="p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
          <div className="bg-blue-100 p-2 rounded-lg">
            <Snowflake className="w-6 h-6 text-blue-600" />
          </div>
          Technical Specifications
        </h2>

        {/* Desktop Tabs */}
        <div className="hidden md:block">
          {/* Tab Navigation */}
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
                {group.title}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="grid gap-4">
            {specGroups
              .filter(group => group.id === activeTab)
              .map((group) => (
                <div key={group.id} className="space-y-3">
                  {group.specs.map((spec, index) => (
                    <div
                      key={index}
                      className="flex justify-between items-center py-3 px-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <span className="font-medium text-gray-800">{spec.key}</span>
                      <span className="text-gray-900 font-semibold">{spec.value}</span>
                    </div>
                  ))}
                </div>
              ))}
          </div>
        </div>

        {/* Mobile Accordion */}
        <div className="md:hidden space-y-3">
          {specGroups.map((group) => (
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
          ))}
        </div>

      </div>
    </div>
  );
}