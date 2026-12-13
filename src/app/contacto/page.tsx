import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import { SitePage } from '@/components/SitePage';
import { ContactSection } from '@/components/ContactSection';
import { ContactTopics } from '@/components/contact/ContactTopics';
import { ContactFaq } from '@/components/contact/ContactFaq';
import { ContactWork } from '@/components/contact/ContactWork';
import { HomeClosing } from '@/components/home/HomeClosing';

export const metadata: Metadata = pageMetadata('/contacto', {
  title: 'Contacto | TreesSet Developers',
  description: 'Cuéntanos tu idea y construyamos juntos tu próximo proyecto de software.',
});

export default function ContactPage() {
  return (
    <SitePage footer={<HomeClosing showClosing={false} />}>
      <ContactSection />
      <ContactTopics />
      <ContactFaq />
      <ContactWork />
    </SitePage>
  );
}
