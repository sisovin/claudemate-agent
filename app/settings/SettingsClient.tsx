"use client";

import { useLanguage } from "@/app/providers/LanguageProvider";
import { ModeToggle } from "@/components/ModeToggle";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";

interface SettingsClientProps {
  userId: string;
}

export default function SettingsClient({ userId }: SettingsClientProps) {
  const { t, language, setLanguage } = useLanguage();
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    newsletter: true,
  });
  const [privacy, setPrivacy] = useState({
    profileVisibility: "public",
    activityVisibility: "followers",
  });
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // In a real app, you would save the settings to your backend here
    setIsSaving(false);
  };

  return (
    <div className="container max-w-3xl py-10">
      <h1 className="text-2xl font-bold mb-6">{t("settings.title")}</h1>

      <Tabs defaultValue="account">
        <TabsList className="mb-8">
          <TabsTrigger value="account">{t("settings.account")}</TabsTrigger>
          <TabsTrigger value="notifications">
            {t("settings.notifications")}
          </TabsTrigger>
          <TabsTrigger value="appearance">{t("settings.theme")}</TabsTrigger>
          <TabsTrigger value="privacy">{t("settings.privacy")}</TabsTrigger>
        </TabsList>

        {/* Account Settings Tab */}
        <TabsContent value="account">
          <Card>
            <CardHeader>
              <CardTitle>{t("settings.account")}</CardTitle>
              <CardDescription>
                Manage your account settings and preferences.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>{t("settings.language")}</Label>
                <div className="flex items-center space-x-2">
                  <Button
                    variant={language === "en" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setLanguage("en")}
                  >
                    English
                  </Button>
                  <Button
                    variant={language === "km" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setLanguage("km")}
                  >
                    ភាសាខ្មែរ
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Email Verification</Label>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm">
                    Verify Email
                  </Button>
                  <span className="text-sm text-yellow-600 dark:text-yellow-400">
                    Not verified
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Password</Label>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm">
                    Change Password
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>{t("settings.notifications")}</CardTitle>
              <CardDescription>
                Configure how you want to receive notifications.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Email Notifications</Label>
                  <p className="text-sm text-muted-foreground">
                    Receive notifications via email.
                  </p>
                </div>{" "}
                <Switch
                  checked={notifications.email}
                  onCheckedChange={(checked: boolean) =>
                    setNotifications({ ...notifications, email: checked })
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Push Notifications</Label>
                  <p className="text-sm text-muted-foreground">
                    Receive push notifications in your browser.
                  </p>
                </div>{" "}
                <Switch
                  checked={notifications.push}
                  onCheckedChange={(checked: boolean) =>
                    setNotifications({ ...notifications, push: checked })
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Newsletter</Label>
                  <p className="text-sm text-muted-foreground">
                    Receive our occasional newsletter with updates and tips.
                  </p>
                </div>{" "}
                <Switch
                  checked={notifications.newsletter}
                  onCheckedChange={(checked: boolean) =>
                    setNotifications({ ...notifications, newsletter: checked })
                  }
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={handleSubmit} disabled={isSaving}>
                {isSaving ? "Saving..." : t("settings.save")}
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        {/* Appearance Tab */}
        <TabsContent value="appearance">
          <Card>
            <CardHeader>
              <CardTitle>{t("settings.theme")}</CardTitle>
              <CardDescription>
                Customize the appearance of the application.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>Color Theme</Label>
                <div className="flex items-center space-x-2">
                  <ModeToggle />
                  <span className="text-sm text-muted-foreground ml-2">
                    Select light, dark, or system theme
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Privacy Tab */}
        <TabsContent value="privacy">
          <Card>
            <CardHeader>
              <CardTitle>{t("settings.privacy")}</CardTitle>
              <CardDescription>
                Control who can see your information and activity.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <Label>Profile Visibility</Label>{" "}
                <RadioGroup
                  value={privacy.profileVisibility}
                  onValueChange={(value: string) =>
                    setPrivacy({ ...privacy, profileVisibility: value })
                  }
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="public" id="public" />
                    <Label htmlFor="public">
                      Public - Anyone can see your profile
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="followers" id="followers" />
                    <Label htmlFor="followers">
                      Followers - Only your followers can see your profile
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="private" id="private" />
                    <Label htmlFor="private">
                      Private - Only you can see your profile
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label>Activity Visibility</Label>{" "}
                <RadioGroup
                  value={privacy.activityVisibility}
                  onValueChange={(value: string) =>
                    setPrivacy({ ...privacy, activityVisibility: value })
                  }
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="public" id="activity-public" />
                    <Label htmlFor="activity-public">
                      Public - Anyone can see your activity
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="followers" id="activity-followers" />
                    <Label htmlFor="activity-followers">
                      Followers - Only your followers can see your activity
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="private" id="activity-private" />
                    <Label htmlFor="activity-private">
                      Private - Only you can see your activity
                    </Label>
                  </div>
                </RadioGroup>
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={handleSubmit} disabled={isSaving}>
                {isSaving ? "Saving..." : t("settings.save")}
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
