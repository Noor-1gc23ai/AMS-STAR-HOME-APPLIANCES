"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/fetcher";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bell, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<any[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const fetchNotifications = () => {
    apiFetch("/api/notifications")
      .then((res: any) => {
        setNotifications(res.notifications || res.data?.notifications || []);
        setUnreadCount(res.unreadCount || res.data?.unreadCount || 0);
      })
      .catch((err: any) => toast.error(err.message || "Failed to load notifications"))
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const markAsRead = async (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)));
    setUnreadCount((c) => Math.max(0, c - 1));
    try {
      await apiFetch(`/api/notifications/${id}/read`, { method: "PATCH" });
    } catch (err: any) {
      toast.error(err.message || "Failed to update notification");
      fetchNotifications();
    }
  };

  const markAllAsRead = async () => {
    const previous = notifications;
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    setUnreadCount(0);
    try {
      await apiFetch("/api/notifications", { method: "PATCH" });
      toast.success("All notifications marked as read");
    } catch (err: any) {
      setNotifications(previous);
      toast.error(err.message || "Failed to mark all as read");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl sm:text-3xl font-bold font-heading">Notifications</h1>
        {unreadCount > 0 && (
          <Button variant="outline" size="sm" onClick={markAllAsRead}>
            Mark all as read
          </Button>
        )}
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[1,2,3].map(i => <div key={i} className="h-24 bg-muted animate-pulse rounded-xl" />)}
        </div>
      ) : notifications.length > 0 ? (
        <div className="space-y-4">
          {notifications.map((n) => (
            <Card
              key={n.id}
              onClick={() => !n.isRead && markAsRead(n.id)}
              className={n.isRead ? "bg-background" : "bg-primary/5 border-primary/20 cursor-pointer active:scale-[0.995] transition-transform"}
            >
              <CardContent className="p-4 flex gap-4 items-start">
                <div className={`p-2 rounded-full mt-1 ${n.isRead ? "bg-muted text-muted-foreground" : "bg-primary/20 text-primary"}`}>
                  <Bell className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-base">{n.title}</h4>
                  <p className="text-muted-foreground text-sm mt-1">{n.message}</p>
                  <p className="text-xs text-muted-foreground mt-2">{new Date(n.createdAt).toLocaleString()}</p>
                </div>
                {!n.isRead && (
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0"></div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="bg-muted/30 border-dashed border-2 py-16">
          <CardContent className="flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-16 h-16 bg-background rounded-full flex items-center justify-center text-muted-foreground shadow-sm">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-xl font-semibold">You&apos;re all caught up!</h3>
              <p className="text-muted-foreground mt-1">No new notifications to show right now.</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
