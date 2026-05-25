"use client";

import { useState } from "react";
import { Card, CardContent, Badge, Button } from "@/components/ui";
import { Shield, School, Users, FileText, MessageCircle, DollarSign, TrendingUp, AlertTriangle } from "lucide-react";

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "Overview", icon: TrendingUp },
    { id: "schools", label: "Schools", icon: School },
    { id: "users", label: "Users", icon: Users },
    { id: "content", label: "Content", icon: FileText },
    { id: "reviews", label: "Reviews", icon: MessageCircle },
    { id: "revenue", label: "Revenue", icon: DollarSign },
    { id: "moderation", label: "Moderation", icon: Shield },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-text-primary">Admin Panel</h1>
          <p className="text-sm text-text-secondary mt-1">Platform management dashboard</p>
        </div>
        <Badge variant="primary" size="lg">
          <Shield className="h-3.5 w-3.5" /> Admin
        </Badge>
      </div>

      <div className="flex overflow-x-auto gap-2 mb-8 pb-2 scrollbar-hide">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? "bg-primary text-white"
                  : "bg-surface text-text-secondary hover:bg-border"
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {activeTab === "overview" && (
        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "Total Schools", value: "10", icon: School, change: "+12%", color: "primary" },
              { label: "Total Users", value: "0", icon: Users, change: "-", color: "secondary" },
              { label: "Pending Reviews", value: "0", icon: MessageCircle, change: "-", color: "warning" },
              { label: "Revenue (30d)", value: "₦0", icon: DollarSign, change: "-", color: "success" },
            ].map((stat) => (
              <Card key={stat.label}>
                <CardContent className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className={`h-10 w-10 rounded-xl bg-${stat.color}/10 flex items-center justify-center`}>
                      <stat.icon className={`h-5 w-5 text-${stat.color}`} />
                    </div>
                    <span className="text-xs text-success font-medium">{stat.change}</span>
                  </div>
                  <div className="text-2xl font-bold text-text-primary">{stat.value}</div>
                  <div className="text-sm text-text-secondary">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold text-text-primary mb-4">Quick Actions</h3>
              <div className="grid sm:grid-cols-3 gap-3">
                <Button variant="outline" className="justify-start"><School className="h-4 w-4" /> Add New School</Button>
                <Button variant="outline" className="justify-start"><Users className="h-4 w-4" /> Moderate Users</Button>
                <Button variant="outline" className="justify-start"><FileText className="h-4 w-4" /> Create Article</Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle className="h-5 w-5 text-warning" />
                <h3 className="font-semibold text-text-primary">Awaiting Moderation</h3>
              </div>
              <p className="text-sm text-text-secondary">No items pending moderation.</p>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab !== "overview" && (
        <div className="text-center py-16">
          <span className="text-4xl">🛠️</span>
          <h2 className="text-xl font-semibold text-text-primary mt-4 mb-2">{tabs.find((t) => t.id === activeTab)?.label}</h2>
          <p className="text-text-secondary">Management interface for this section is under development.</p>
        </div>
      )}
    </div>
  );
}
