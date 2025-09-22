"use client";

import { AppHeader } from "@/components/shared/AppHeader";
import { EmergencyControls } from "@/components/dashboard/EmergencyControls";
import { VoiceSOS } from "@/components/dashboard/VoiceSOS";
import { PhotoReporter } from "@/components/dashboard/PhotoReporter";
import { SafePath } from "@/components/dashboard/SafePath";
import CommunityHelp from "@/components/dashboard/CommunityHelp";
import { SafetyIndex } from "@/components/dashboard/SafetyIndex";
import { AlertsFeed } from "@/components/dashboard/AlertsFeed";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import dynamic from "next/dynamic";
import { useUIText } from "@/lib/language-context";
import ProfilePage from "../profile/page";
import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { 
  Loader2, 
  User, 
  Shield, 
  Bell, 
  Phone, 
  Settings,
  Activity,
  FileText,
  Home,
  MapPin,
  Menu,
  X,
  ShieldCheck,
  LogOut,
  Users,
  Route
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

export default function DashboardPage() {
  const uiText = useUIText();
  
  // Alert banner state
  const [latestAlert, setLatestAlert] = useState<any>(null);
  const [alertLoading, setAlertLoading] = useState(true);
  
  // Dynamically import MyReports, SafetyCenter, and ProfileSettings if they exist
  const MyReports = () => <div>{uiText.comingSoon}</div>;
  const SafetyCenter = () => <div>{uiText.comingSoon}</div>;
  const ProfileSettings = () => <ProfilePage />;
  useEffect(() => {
    const alertsQuery = query(collection(db, "alerts"), orderBy("timestamp", "desc"));
    const unsub = onSnapshot(alertsQuery, (snapshot) => {
      if (!snapshot.empty) {
        setLatestAlert(snapshot.docs[0].data());
      } else {
        setLatestAlert(null);
      }
      setAlertLoading(false);
    });
    return () => unsub();
  }, []);
  const [isClient, setIsClient] = useState(false);
  const [activeSection, setActiveSection] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [loadingUser, setLoadingUser] = useState(true);
  const router = typeof window !== 'undefined' ? require('next/navigation').useRouter() : null;

  useEffect(() => {
    setIsClient(true);
    if (typeof window !== 'undefined') {
      const userType = localStorage.getItem('userType');
      if (userType === 'admin') {
        // Redirect admins to the admin dashboard
        window.location.href = '/admin/dashboard';
        return;
      }
      // Fetch user details from Firestore using email from localStorage
      const email = localStorage.getItem('userEmail');
      if (email) {
        const fetchUser = async () => {
          try {
            const userDocRef = doc(db, 'users', email);
            const userDoc = await getDoc(userDocRef);
            if (userDoc.exists()) {
              setUser(userDoc.data());
            } else {
              setUser(null);
            }
          } catch (e) {
            setUser(null);
          } finally {
            setLoadingUser(false);
          }
        };
        fetchUser();
      } else {
        setLoadingUser(false);
      }
    }
  }, []);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Navbar like login page */}
      <nav className="bg-white shadow-md border-b border-gray-200 relative z-30">
        <div className="container mx-auto flex items-center justify-between p-4">
          <div className="flex items-center space-x-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleSidebar}
              className="p-2 hover:bg-gray-100"
            >
              <Menu className="h-5 w-5" />
            </Button>
            <Link href="/" className="flex items-center space-x-3">
              <div className="bg-blue-800 p-2 rounded-lg">
                <ShieldCheck className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-blue-900">{uiText.suraksha}</h1>
                <p className="text-xs text-gray-500">{uiText.emergencyResponsePortal}</p>
              </div>
            </Link>
          </div>
          <div className="text-xs text-gray-500">
            {uiText.governmentOfIndia}
          </div>
        </div>

      </nav>
      {/* Alert Banner Below Navbar */}
      <div className="w-full">
        {alertLoading ? null : latestAlert ? (
          <div className="bg-red-600 text-white py-2 font-bold text-lg overflow-hidden relative">
            <div
              className="whitespace-nowrap animate-scroll px-2"
              style={{ display: "inline-block", minWidth: "100%" }}
            >
              🚨 {latestAlert.title}: {latestAlert.content}
            </div>
          </div>
        ) : (
          <div className="bg-green-600 text-white py-2 font-bold text-lg text-center">
            ✅ {uiText.allSafeNoActiveAlerts}.
          </div>
        )}
      </div>

      <div className="flex flex-1 relative">
        {/* Hamburger Sidebar Overlay */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={toggleSidebar}
          />
        )}

        {/* Sidebar */}
        <aside className={`
          fixed top-0 left-0 h-full w-80 bg-white shadow-xl border-r border-gray-200 z-50 transform transition-transform duration-300 ease-in-out overflow-y-auto
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
          <div className="flex flex-col h-full">
            {/* Sidebar Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-blue-50 flex-shrink-0">
              <div className="flex items-center space-x-3">
                <div className="bg-blue-800 p-2 rounded-lg">
                  <ShieldCheck className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h2 className="font-semibold text-blue-900">{uiText.suraksha} {uiText.menu}</h2>
                  <p className="text-xs text-gray-600">{uiText.dashboardNavigation}</p>
                </div>
              </div>
              <Button variant="ghost" size="sm" onClick={toggleSidebar}>
                <X className="h-5 w-5" />
              </Button>
            </div>

            {/* User Profile */}
            <div className="p-4 border-b border-gray-200 flex-shrink-0">
              <div className="flex items-center space-x-3">
                <div className="bg-blue-800 p-2 rounded-lg">
                  <User className="h-5 w-5 text-white" />
                </div>
                <div>
                  {loadingUser ? (
                    <span className="text-xs text-gray-500">{uiText.loadingDotDotDot}</span>
                  ) : user ? (
                    <>
                      <h3 className="font-medium text-gray-900">{user.name || user.email}</h3>
                      <p className="text-xs text-gray-500">{user.email}</p>
                      <Badge className="mt-1 bg-green-100 text-green-800 text-xs">{uiText.verified}</Badge>
                    </>
                  ) : (
                    <>
                      <h3 className="font-medium text-gray-900">{uiText.unknownUser}</h3>
                      <p className="text-xs text-gray-500">{uiText.notLoggedIn}</p>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto">
              {/* Main Navigation */}
              <div className="p-4">
                <h4 className="font-medium text-gray-900 mb-3 text-sm">{uiText.mainNavigation}</h4>
                <nav className="space-y-1">
                  <Button 
                    variant={activeSection === 'dashboard' ? 'default' : 'ghost'} 
                    className="w-full justify-start"
                    onClick={() => {
                      setActiveSection('dashboard');
                      setSidebarOpen(false);
                    }}
                  >
                    <Home className="h-4 w-4 mr-3" />
                    {uiText.dashboard}
                  </Button>
                  <Button 
                    variant={activeSection === 'alerts' ? 'default' : 'ghost'} 
                    className="w-full justify-start"
                    onClick={() => {
                      setActiveSection('alerts');
                      setSidebarOpen(false);
                    }}
                  >
                    <Bell className="h-4 w-4 mr-3" />
                    {uiText.alertsAndNotifications}
                  </Button>
                  <Button 
                    variant={activeSection === 'reports' ? 'default' : 'ghost'} 
                    className="w-full justify-start"
                    onClick={() => {
                      setActiveSection('reports');
                      setSidebarOpen(false);
                    }}
                  >
                    <FileText className="h-4 w-4 mr-3" />
                    {uiText.myReports}
                  </Button>
                  <Button 
                    variant={activeSection === 'safety' ? 'default' : 'ghost'} 
                    className="w-full justify-start"
                    onClick={() => {
                      setActiveSection('safety');
                      setSidebarOpen(false);
                    }}
                  >
                    <Shield className="h-4 w-4 mr-3" />
                    {uiText.safetyCenter}
                  </Button>
                </nav>
              </div>

              {/* Tools & Features */}
              <div className="p-4 border-t border-gray-200">
                <h4 className="font-medium text-gray-900 mb-3 text-sm">{uiText.toolsAndFeatures}</h4>
                <nav className="space-y-1">
                  <Button 
                    variant={activeSection === 'safepath' ? 'default' : 'ghost'} 
                    className="w-full justify-start"
                    onClick={() => {
                      setActiveSection('safepath');
                      setSidebarOpen(false);
                    }}
                  >
                    <Route className="h-4 w-4 mr-3" />
                    {uiText.safePathGuide}
                  </Button>
                  <Button 
                    variant={activeSection === 'community' ? 'default' : 'ghost'} 
                    className="w-full justify-start"
                    onClick={() => {
                      setActiveSection('community');
                      setSidebarOpen(false);
                    }}
                  >
                    <Users className="h-4 w-4 mr-3" />
                    {uiText.communityHelp}
                  </Button>
                  <Button 
                    variant={activeSection === 'profile' ? 'default' : 'ghost'} 
                    className="w-full justify-start"
                    onClick={() => {
                      setActiveSection('profile');
                      setSidebarOpen(false);
                    }}
                  >
                    <User className="h-4 w-4 mr-3" />
                    {uiText.profileSettings}
                  </Button>
                </nav>
              </div>

              {/* Emergency Contacts */}
              <div className="p-4 border-t border-gray-200">
                <h4 className="font-medium text-gray-900 mb-3 text-sm">{uiText.emergencyContacts}</h4>
                <div className="space-y-2">
                  <Button variant="outline" size="sm" className="w-full justify-start text-red-600 border-red-200 hover:bg-red-50">
                    <Phone className="h-3 w-3 mr-2" />
                    {uiText.police}: 100
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start text-orange-600 border-orange-200 hover:bg-orange-50">
                    <Phone className="h-3 w-3 mr-2" />
                    {uiText.fire}: 101
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start text-green-600 border-green-200 hover:bg-green-50">
                    <Phone className="h-3 w-3 mr-2" />
                    {uiText.medical}: 102
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start text-blue-600 border-blue-200 hover:bg-blue-50">
                    <Phone className="h-3 w-3 mr-2" />
                    {uiText.emergency}: 112
                  </Button>
                </div>
              </div>
            </div>

            {/* Logout - Fixed at bottom */}
            <div className="p-4 border-t border-gray-200 flex-shrink-0 bg-gray-50">
              <Link href="/login">
                <Button variant="outline" className="w-full justify-start text-gray-600 hover:bg-gray-100">
                  <LogOut className="h-4 w-4 mr-3" />
                  {uiText.logout}
                </Button>
              </Link>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-6">
          {isClient ? (
            <>
              {/* Page Title */}
              <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">
                  {activeSection === 'dashboard' && uiText.emergencyDashboard}
                  {activeSection === 'alerts' && uiText.alertsAndNotifications}
                  {activeSection === 'reports' && uiText.myReports}
                  {activeSection === 'safety' && uiText.safetyCenter}
                  {activeSection === 'safepath' && uiText.safePathGuide}
                  {activeSection === 'community' && uiText.communityHelp}
                  {activeSection === 'profile' && uiText.profileSettings}
                </h1>
                <p className="text-gray-600">
                  {activeSection === 'dashboard' && uiText.monitorSafetyStatus}
                  {activeSection === 'alerts' && uiText.viewEmergencyAlerts}
                  {activeSection === 'reports' && uiText.viewManageReports}
                  {activeSection === 'safety' && uiText.accessSafetyResources}
                  {activeSection === 'safepath' && uiText.getSafeRouteRecommendations}
                  {activeSection === 'community' && uiText.connectCommunity}
                  {activeSection === 'profile' && uiText.manageProfileSettings}
                </p>
              </div>

              {/* Section Content */}
              {activeSection === 'dashboard' && (
                <div className="space-y-8">
                  {/* Emergency Controls - Top Priority */}
                  <div className="bg-white rounded-xl shadow p-6">
                    <EmergencyControls />
                  </div>

                  {/* Main Dashboard Grid - Core Features */}
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {/* Voice Assistance */}
                    <div className="bg-white rounded-xl shadow p-6 border-l-4 border-red-500">
                      <div className="flex items-center mb-4">
                        <div className="bg-red-100 p-2 rounded-lg mr-3">
                          <Phone className="h-5 w-5 text-red-600" />
                        </div>
                        <h3 className="font-semibold text-gray-900">{uiText.voiceAssistance}</h3>
                      </div>
                      <VoiceSOS />
                    </div>

                    {/* Photo & Text Reporting */}
                    <div className="bg-white rounded-xl shadow p-6 border-l-4 border-blue-500">
                      <div className="flex items-center mb-4">
                        <div className="bg-blue-100 p-2 rounded-lg mr-3">
                          <FileText className="h-5 w-5 text-blue-600" />
                        </div>
                        <h3 className="font-semibold text-gray-900">{uiText.reportIncident}</h3>
                      </div>
                      <PhotoReporter />
                    </div>

                    {/* AI Safety Index */}
                    <div className="bg-white rounded-xl shadow p-6 border-l-4 border-green-500">
                      <div className="flex items-center mb-4">
                        <div className="bg-green-100 p-2 rounded-lg mr-3">
                          <Activity className="h-5 w-5 text-green-600" />
                        </div>
                        <h3 className="font-semibold text-gray-900">{uiText.aiSafetyIndex}</h3>
                      </div>
                      <SafetyIndex />
                    </div>
                  </div>
                </div>
              )}
              {activeSection === 'alerts' && <AlertsFeed />}
              {activeSection === 'reports' && <MyReports />}
              {activeSection === 'safety' && <SafetyCenter />}
              {activeSection === 'safepath' && (
                <div className="bg-white rounded-xl shadow p-6">
                  <SafePath />
                </div>
              )}
              {activeSection === 'community' && (
                <div className="bg-white rounded-xl shadow p-6">
                  <CommunityHelp />
                </div>
              )}
              {activeSection === 'profile' && <ProfileSettings />}
            </>
          ) : (
            <div className="flex items-center justify-center h-[calc(100vh-10rem)]">
              <Loader2 className="h-10 w-10 animate-spin text-primary" />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}