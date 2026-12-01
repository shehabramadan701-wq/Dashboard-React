import { useGetClientsQuery } from '@/api/landingApi';
import { Container } from '@/components/ui/Container';
import { Icon } from '@/components/ui/Icon';
import { Marquee } from '@/components/ui/Marquee';
import { Reveal } from '@/components/ui/Reveal';

export function Clients() {
  const { data: clients = [] } = useGetClientsQuery();

  return (
    <section aria-label="عملاؤنا" className="py-20 md:py-28">
      <Container>
        <Reveal>
          <p className="text-center text-paper/50">براندات كتير وثقت فينا — ودول شوية منهم</p>
        </Reveal>
      </Container>

      <Marquee
        speed={50}
        pauseOnHover
        className="mt-10 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
      >
        {clients.map((client) => (
          <span
            key={client.id}
            className="mx-8 flex items-center gap-3 whitespace-nowrap font-display text-2xl font-bold text-paper/35 transition-colors duration-300 hover:text-paper md:mx-12 md:text-3xl"
          >
            <Icon name={client.icon} className="h-7 w-7 md:h-8 md:w-8" />
            {client.name}
          </span>
        ))}
      </Marquee>
    </section>
  );
}
