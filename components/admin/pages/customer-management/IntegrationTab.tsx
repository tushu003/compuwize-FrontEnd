import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import reviewbgImg from "@/public/images/client-home/send-reviewbg.png";
import GoogleBigIcon from '@/components/Icons/AdminDashboardIcon/customer-management/GoogleBigIcon';
import FacebookBigIcon from '@/components/Icons/AdminDashboardIcon/customer-management/FacebookBigIcon';
import { Switch } from '@/components/ui/switch';
import StripeIcon from '@/components/Icons/AdminDashboardIcon/customer-management/StripeIcon';
import CustomModal from '@/components/reusable/CustomModal';

// Define integration types
interface Integration {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  enabled: boolean;
  connected: boolean;
}

export default function IntegrationTab() {
  const [integrations, setIntegrations] = useState<Integration[]>([
    {
      id: 'google',
      name: 'Google',
      description: 'Connect your Google business account to manage customer reviews effortlessly.',
      icon: <GoogleBigIcon />,
      enabled: false,
      connected: false
    },
    {
      id: 'facebook',
      name: 'Facebook',
      description: 'Connect your Facebook Business account to manage pages, reviews, and customer interactions.',
      icon: <FacebookBigIcon />,
      enabled: false,
      connected: false
    },
    {
      id: 'stripe',
      name: 'Stripe',
      description: 'Connect your Stripe account to manage payments, subscriptions, and customer billing.',
      icon: <StripeIcon/>,
      enabled: false,
      connected: false
    }
  ]);

  const [selectedIntegration, setSelectedIntegration] = useState<Integration | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalSwitchEnabled, setModalSwitchEnabled] = useState(false);
  const [isDisconnectModal, setIsDisconnectModal] = useState(false);
  const [canDisconnect, setCanDisconnect] = useState(false);

  // Filter connected and available integrations
  const connectedIntegrations = integrations.filter(integration => integration.connected);
  const availableIntegrations = integrations.filter(integration => !integration.connected);

  const handleViewIntegration = (integration: Integration) => {
    setSelectedIntegration(integration);
    setModalSwitchEnabled(integration.enabled);
    setIsModalOpen(true);
    setIsDisconnectModal(false);
  };

  const handleModalSwitchToggle = (enabled: boolean) => {
    setModalSwitchEnabled(enabled);
  };

  const handleConnectIntegration = () => {
    if (selectedIntegration) {
      // Update the integration status to connected
      setIntegrations(prev => prev.map(integration => 
        integration.id === selectedIntegration.id 
          ? { 
              ...integration, 
              enabled: true, // Always enable when connecting
              connected: true
            } 
          : integration
      ));
      
      setIsModalOpen(false);
      setModalSwitchEnabled(false);
    }
  };

  const openDisconnectModal = (integration: Integration) => {
    setSelectedIntegration(integration);
    setModalSwitchEnabled(integration.enabled);
    setCanDisconnect(false); // Disconnect button disabled initially
    setIsDisconnectModal(true);
    setIsModalOpen(true);
  };

  const handleDisconnectIntegration = () => {
    if (selectedIntegration) {
      setIntegrations(prev => prev.map(integration => 
        integration.id === selectedIntegration.id 
          ? { 
              ...integration, 
              enabled: false,
              connected: false
            } 
          : integration
      ));
      
      setIsModalOpen(false);
      setIsDisconnectModal(false);
      setCanDisconnect(false);
    }
  };

  // Effect to enable/disable disconnect button based on switch state
  useEffect(() => {
    if (isDisconnectModal && selectedIntegration) {
      // Disconnect button enabled only when switch is OFF (false)
      setCanDisconnect(!modalSwitchEnabled);
    }
  }, [modalSwitchEnabled, isDisconnectModal, selectedIntegration]);

  return (
    <div>
      {/* Connected Integrations Section - Only show if there are connected integrations */}
      {connectedIntegrations.length > 0 && (
        <>
          <div className="p-6 relative border border-[#272725] rounded-t-2xl mb-6">
            <Image
              src={reviewbgImg}
              alt="review-image"
              className="absolute top-0 left-0"
            />
            <h2 className="text-[#C1C2C5] text-xl font-semibold relative z-10">
              Connected
            </h2>
          </div>
          <div className="p-6 border-x border-b border-[#272725] rounded-b-2xl mb-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {connectedIntegrations.map((integration) => (
                <div key={integration.id} className="flex flex-col">
                  <div className="p-5 border border-[#383A3F] rounded-t-2xl flex-grow">
                    <div className="flex justify-between items-center">
                      {integration.icon}
                      <div className="flex items-center gap-2">
                        <Switch 
                          checked={integration.enabled} 
                          className={`data-[state=checked]:bg-[#4F46E5] ${integration.enabled ? 'cursor-pointer' : 'cursor-not-allowed'}`}
                          disabled={!integration.enabled}
                          onClick={() => integration.enabled && openDisconnectModal(integration)}
                        />
                      </div>
                    </div>
                    <div className="mt-6">
                      <h3 className="text-white text-base font-semibold">{integration.name}</h3>
                      <p className="text-xs text-[#909296] mt-2">{integration.description}</p>
                    </div>
                  </div>
                  <div className="p-4 border-x border-b border-[#383A3F] rounded-b-2xl flex justify-end items-center">
                    <button 
                      onClick={() => openDisconnectModal(integration)}
                      className="text-[#FE5000] text-sm font-semibold cursor-pointer hover:text-[#FE5000]/80 transition-colors"
                    >
                      View Integration
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Available Integrations Section - Only show if there are available integrations */}
      {availableIntegrations.length > 0 && (
        <>
          <div className="p-6 relative border border-[#272725] rounded-t-2xl">
            <Image
              src={reviewbgImg}
              alt="review-image"
              className="absolute top-0 left-0"
            />
            <h2 className="text-[#C1C2C5] text-xl font-semibold relative z-10">
              Available
            </h2>
          </div>
          <div className="p-6 border-x border-b border-[#272725] rounded-b-2xl">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {availableIntegrations.map((integration) => (
                <div key={integration.id} className="flex flex-col">
                  <div className="p-5 border border-[#383A3F] rounded-t-2xl flex-grow">
                    <div className="flex justify-between items-center">
                      {integration.icon}
                      {/* No switch in available cards */}
                    </div>
                    <div className="mt-6">
                      <h3 className="text-white text-base font-semibold">{integration.name}</h3>
                      <p className="text-xs text-[#909296] mt-2">{integration.description}</p>
                    </div>
                  </div>
                  <div className="p-4 border-x border-b border-[#383A3F] rounded-b-2xl flex justify-end items-center">
                    <button 
                      onClick={() => handleViewIntegration(integration)}
                      className="text-white text-sm font-semibold cursor-pointer hover:text-[#FE5000] transition-colors"
                    >
                      View Integration
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Custom Modal for Available Integrations */}
      {selectedIntegration && !isDisconnectModal && (
        <CustomModal
          isOpen={isModalOpen && !isDisconnectModal}
          onClose={() => {
            setIsModalOpen(false);
            setModalSwitchEnabled(false);
          }}
          closeButton={true}
          className="max-w-md"
          title="Connect Integration"
          subTitle={selectedIntegration.name}
        >
          <div className="p-6">
            <div className=' mb-2 flex items-center justify-center'>
            {selectedIntegration.icon}

            </div>
            {/* Simple two-line content */}
            <div className="mb-6">
              <p className="text-[#C1C2C5] text-sm mb-2">
                Connect your {selectedIntegration.name} account to start using its features.
              </p>
              <p className="text-[#909296] text-xs">
                Enable the switch below and click Connect to authorize the integration.
              </p>
            </div>

            {/* Switch Section */}
            <div className="flex items-center justify-between p-4 border border-[#383A3F] rounded-lg mb-6">
              <div>
                <h4 className="text-white font-medium">Enable Integration</h4>
                <p className="text-xs text-[#909296] mt-1">
                  Activate to connect this integration
                </p>
              </div>
              <Switch 
                checked={modalSwitchEnabled}
                onCheckedChange={handleModalSwitchToggle}
                className="data-[state=checked]:bg-[#4F46E5]"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => setIsModalOpen(false)}
                className="flex-1 py-3 px-4 bg-transparent border border-[#383A3F] text-white rounded-lg font-medium hover:bg-[#383A3F] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleConnectIntegration}
                disabled={!modalSwitchEnabled}
                className={`flex-1 py-3 px-4 rounded-lg font-medium transition-colors ${
                  modalSwitchEnabled 
                    ? 'bg-[#FE5000] text-white hover:bg-[#FE5000]/90' 
                    : 'bg-[#383A3F] text-[#909296] cursor-not-allowed'
                }`}
              >
                Connect
              </button>
            </div>
          </div>
        </CustomModal>
      )}

      {/* Custom Modal for Disconnecting Connected Integrations */}
      {selectedIntegration && isDisconnectModal && (
        <CustomModal
          isOpen={isModalOpen && isDisconnectModal}
          onClose={() => {
            setIsModalOpen(false);
            setIsDisconnectModal(false);
            setCanDisconnect(false);
          }}
          closeButton={true}
          className="max-w-md"
          title="Disconnect Integration"
          subTitle={selectedIntegration.name}
        >
          <div className="p-6">
            {/* Simple two-line content */}
            <div className="mb-6">
              <p className="text-[#C1C2C5] text-sm mb-2">
                To disconnect {selectedIntegration.name} integration, first turn off the switch.
              </p>
              <p className="text-[#909296] text-xs">
                Disconnect button will be enabled once the integration is turned off.
              </p>
            </div>

            {/* Switch Section */}
            <div className="flex items-center justify-between p-4 border border-[#383A3F] rounded-lg mb-6">
              <div>
                <h4 className="text-white font-medium">Turn Off Integration</h4>
                <p className="text-xs text-[#909296] mt-1">
                  Switch must be OFF to disconnect
                </p>
              </div>
              <Switch 
                checked={modalSwitchEnabled}
                onCheckedChange={handleModalSwitchToggle}
                className="data-[state=checked]:bg-[#4F46E5]"
              />
            </div>

            {/* Status indicator */}
            <div className={`p-3 mb-6 rounded-lg ${canDisconnect ? 'bg-green-500/10 border border-green-500/30' : 'bg-yellow-500/10 border border-yellow-500/30'}`}>
              <p className={`text-sm font-medium ${canDisconnect ? 'text-green-400' : 'text-yellow-400'}`}>
                {canDisconnect 
                  ? '✓ Integration is ready to be disconnected' 
                  : '⚠ Turn off the integration first to disconnect'
                }
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setIsModalOpen(false);
                  setIsDisconnectModal(false);
                  setCanDisconnect(false);
                }}
                className="flex-1 py-3 px-4 bg-transparent border border-[#383A3F] text-white rounded-lg font-medium hover:bg-[#383A3F] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleDisconnectIntegration}
                disabled={!canDisconnect}
                className={`flex-1 py-3 px-4 rounded-lg font-medium transition-colors ${
                  canDisconnect 
                    ? 'bg-[#FE5000] text-white hover:bg-[#FE5000]/90' 
                    : 'bg-[#383A3F] text-[#909296] cursor-not-allowed'
                }`}
              >
                Disconnect
              </button>
            </div>
          </div>
        </CustomModal>
      )}
    </div>
  );
}