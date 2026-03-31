import { AppShell } from '../components/tellgo/app-shell';
import { AppCard, DetailRow, TellgoHeader } from '../components/tellgo/ui';
export default function EsimAdditionalScreen() {
    return (<AppShell>
      <TellgoHeader backHref="/esim-details" title="Additional Information"/>

      <AppCard>
        <DetailRow label="Network" value="Zain"/>
        <DetailRow label="Plan Type" value="Data Only"/>
        <DetailRow label="Activation Policy" value="The validity period starts when the eSIM connects to any supported network/s."/>
        <DetailRow label="eKYC (Identity verification)" value="Not Required"/>
        <DetailRow label="Top-up Option" value="Available"/>
        <DetailRow label="IP Routing" value="Yes"/>
        <DetailRow label="7 Days - Validity" value="1GB • EXPIRED AT 27 Apr 2025 13:13 (GMT)"/>
      </AppCard>
    </AppShell>);
}
