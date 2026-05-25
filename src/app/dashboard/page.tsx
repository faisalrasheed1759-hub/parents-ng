import type { Metadata } from "next";
import Link from "next/link";
import { Button, Card, CardContent, CardHeader, CardTitle } from "@/components/ui";
import { Heart, Bookmark, MessageCircle, Settings, School, Star } from "lucide-react";

export const metadata: Metadata = { title: "Dashboard", robots: { index: false } };

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-text-primary">My Dashboard</h1>
        <Link href="/dashboard/settings"><Button variant="outline" size="sm"><Settings className="h-4 w-4" /> Settings</Button></Link>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { icon: Heart, label: "Saved Schools", value: "0", href: "/dashboard/saved" },
          { icon: Star, label: "My Reviews", value: "0", href: "/dashboard/reviews" },
          { icon: MessageCircle, label: "Forum Posts", value: "0", href: "/dashboard/posts" },
          { icon: Bookmark, label: "Saved Articles", value: "0", href: "/dashboard/articles" },
        ].map((item) => (
          <Link key={item.label} href={item.href}>
            <Card className="hover:shadow-elevated transition-all">
              <CardContent className="p-5 flex items-center gap-4">
                <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <item.icon className="h-5 w-5 text-primary" />
                </div>
                <div><div className="text-2xl font-bold text-text-primary">{item.value}</div>
                  <div className="text-sm text-text-secondary">{item.label}</div></div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card><CardHeader><CardTitle>Recent Activity</CardTitle></CardHeader>
          <CardContent><p className="text-sm text-text-secondary">No recent activity. Start by exploring schools or joining the community.</p></CardContent></Card>
        <Card><CardHeader><CardTitle>Quick Actions</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <Link href="/schools"><Button variant="outline" className="w-full justify-start"><School className="h-4 w-4" /> Browse Schools</Button></Link>
            <Link href="/community"><Button variant="outline" className="w-full justify-start"><MessageCircle className="h-4 w-4" /> Join Forum</Button></Link>
          </CardContent></Card>
      </div>
    </div>
  );
}
