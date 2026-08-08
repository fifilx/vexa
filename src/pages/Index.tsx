import React, { useState } from 'react';
import { VexaProvider, useVexa } from '../context/VexaContext';
import { AppLayout } from '../components/layout/AppLayout';
import { HomeDashboard } from '../components/dashboard/HomeDashboard';
import { MyVehicles } from '../components/vehicles/MyVehicles';
import { DocumentsRepo } from '../components/documents/DocumentsRepo';
import { ProfileSettings } from '../components/profile/ProfileSettings';
import { PolicyDetailModal } from '../components/policy/PolicyDetailModal';
import { AuthModal } from '../components/auth/AuthModal';

const VexaMainContent: React.FC = () => {
  const { isAuthenticated, activeTab, selectedVehicleId, setSelectedVehicleId } = useVexa();
  const [detailModalVehicleId, setDetailModalVehicleId] = useState<string | null>(null);

  if (!isAuthenticated) {
    return <AuthModal />;
  }

  const handleOpenPolicyDetail = (vehicleId: string) => {
    setSelectedVehicleId(vehicleId);
    setDetailModalVehicleId(vehicleId);
  };

  return (
    <AppLayout>
      {/* Policy Details / History Modal */}
      {detailModalVehicleId && (
        <PolicyDetailModal
          vehicleId={detailModalVehicleId}
          onClose={() => setDetailModalVehicleId(null)}
        />
      )}

      {/* Primary Tab Switching */}
      {activeTab === 'home' && (
        <HomeDashboard onOpenPolicyDetail={handleOpenPolicyDetail} />
      )}

      {activeTab === 'vehicles' && (
        <MyVehicles onOpenPolicyDetail={handleOpenPolicyDetail} />
      )}

      {activeTab === 'documents' && (
        <DocumentsRepo />
      )}

      {activeTab === 'profile' && (
        <ProfileSettings />
      )}
    </AppLayout>
  );
};

const Index: React.FC = () => {
  return (
    <VexaProvider>
      <VexaMainContent />
    </VexaProvider>
  );
};

export default Index;
