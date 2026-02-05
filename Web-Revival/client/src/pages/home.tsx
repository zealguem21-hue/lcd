import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SectionHeading } from "@/components/ui/section-heading";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  BarChart3,
  Code2,
  Database,
  FileSpreadsheet,
  Search,
  PenTool,
  Rocket,
  HeadphonesIcon,
  Users,
  Briefcase,
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
  ArrowRight
} from "lucide-react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertContactMessageSchema, type InsertContactMessage } from "@shared/schema";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useSubmitContact } from "@/hooks/use-contact";

export default function Home() {
  const form = useForm<InsertContactMessage>({
    resolver: zodResolver(insertContactMessageSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: ""
    }
  });

  const mutation = useSubmitContact();

  const onSubmit = (data: InsertContactMessage) => {
    mutation.mutate(data, {
      onSuccess: () => form.reset()
    });
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5 }
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden font-sans">
      <Navbar />

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-background via-blue-950/20 to-background z-10" />
          {/* Abstract pattern grid */}
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-[0.05] mix-blend-overlay" />
        </div>

        <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Soluções de Inteligência de Dados
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
              GESTÃO DE <br />
              <span className="text-gradient-gold">DADOS</span> & <br />
              SOFTWARE
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-lg leading-relaxed">
              Soluções práticas para organizar, manipular e transformar a sua informação com precisão cirúrgica e escalabilidade garantida.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-primary text-background hover:bg-primary/90 font-bold px-8 h-14 text-lg"
                onClick={() => document.getElementById("consulting")?.scrollIntoView({ behavior: "smooth" })}
              >
                Nossos Serviços
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-primary/50 text-primary hover:bg-primary/10 h-14 px-8 text-lg"
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                Fale Conosco
              </Button>
            </div>
          </motion.div>

          {/* Abstract Hero Visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative hidden md:block"
          >
            <div className="relative w-full aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-[100px]" />
              <div className="relative bg-card/50 backdrop-blur-xl border border-white/10 p-8 rounded-2xl shadow-2xl">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-background/80 p-4 rounded-xl border border-white/5">
                    <BarChart3 className="w-8 h-8 text-primary mb-2" />
                    <div className="h-2 w-20 bg-white/20 rounded mb-2" />
                    <div className="h-16 w-full bg-primary/10 rounded-lg relative overflow-hidden">
                       <div className="absolute bottom-0 left-0 w-full h-[60%] bg-primary/40" />
                    </div>
                  </div>
                  <div className="bg-background/80 p-4 rounded-xl border border-white/5 mt-8">
                    <Database className="w-8 h-8 text-blue-400 mb-2" />
                    <div className="h-2 w-20 bg-white/20 rounded mb-2" />
                    <div className="space-y-2">
                      <div className="h-2 w-full bg-white/5 rounded" />
                      <div className="h-2 w-[80%] bg-white/5 rounded" />
                      <div className="h-2 w-[60%] bg-white/5 rounded" />
                    </div>
                  </div>
                  <div className="bg-background/80 p-4 rounded-xl border border-white/5">
                    <Code2 className="w-8 h-8 text-green-400 mb-2" />
                    <div className="h-2 w-20 bg-white/20 rounded mb-2" />
                    <div className="font-mono text-xs text-muted-foreground">
                      &gt; analyzing...<br/>
                      &gt; optimizing...<br/>
                      &gt; done.
                    </div>
                  </div>
                  <div className="bg-background/80 p-4 rounded-xl border border-white/5 mt-8">
                    <FileSpreadsheet className="w-8 h-8 text-yellow-400 mb-2" />
                    <div className="h-2 w-20 bg-white/20 rounded mb-2" />
                    <div className="grid grid-cols-3 gap-1">
                      {[...Array(9)].map((_, i) => (
                        <div key={i} className="h-2 bg-white/10 rounded" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="consulting" className="py-24 bg-card/30 relative">
        <div className="container mx-auto px-6">
          <SectionHeading 
            title="Soluções de Consultoria" 
            subtitle="Transformamos desafios complexos em sistemas eficientes." 
          />
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <BarChart3 className="w-10 h-10 text-primary" />,
                title: "Análise de Dados",
                description: "Insights profundos extraídos dos seus dados para embasar decisões estratégicas e identificar novas oportunidades de mercado."
              },
              {
                icon: <Code2 className="w-10 h-10 text-primary" />,
                title: "Excel para Software",
                description: "Transformamos planilhas complexas e manuais em sistemas web robustos, seguros e acessíveis de qualquer lugar."
              },
              {
                icon: <Database className="w-10 h-10 text-primary" />,
                title: "Gestão da Informação",
                description: "Arquitetura e organização de bancos de dados para garantir integridade, velocidade e segurança no acesso à informação."
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                initial="initial"
                whileInView="whileInView"
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="bg-card border-white/5 h-full hover:border-primary/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/5 group">
                  <CardHeader>
                    <div className="p-3 bg-primary/10 w-fit rounded-xl mb-4 group-hover:bg-primary group-hover:text-background transition-colors duration-300">
                      {service.icon}
                    </div>
                    <CardTitle className="text-2xl mb-2">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base text-muted-foreground">
                      {service.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <SectionHeading title="Como Trabalhamos" />
          
          <div className="grid md:grid-cols-4 gap-8 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
            
            {[
              { step: "01", title: "Diagnóstico", icon: <Search />, desc: "Entendemos a raiz do problema." },
              { step: "02", title: "Desenho", icon: <PenTool />, desc: "Projetamos a solução ideal." },
              { step: "03", title: "Implementação", icon: <Rocket />, desc: "Executamos com agilidade." },
              { step: "04", title: "Suporte", icon: <HeadphonesIcon />, desc: "Garantimos o funcionamento." },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="relative flex flex-col items-center text-center"
              >
                <div className="w-24 h-24 rounded-full bg-card border-4 border-background shadow-xl flex items-center justify-center mb-6 relative z-10 group hover:border-primary transition-colors duration-300">
                  <div className="text-primary group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                  </div>
                  <div className="absolute -top-3 -right-3 bg-primary text-background text-xs font-bold w-8 h-8 flex items-center justify-center rounded-full border-4 border-background">
                    {item.step}
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack Section */}
      <section id="technology" className="py-20 bg-primary/5">
        <div className="container mx-auto px-6 text-center">
          <h3 className="text-xl md:text-2xl font-bold mb-12 text-muted-foreground uppercase tracking-widest">
            Tecnologias que Dominamos
          </h3>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-80">
             {/* Tech Icons - using simple text representation styled to look like tags for cleaner look if icons aren't perfect */}
             {[
               "Python", "Pandas", "Streamlit", "SQL", "React", "Node.js", "Excel"
             ].map((tech, i) => (
               <motion.div 
                  key={tech}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="px-6 py-3 bg-card rounded-xl border border-white/5 font-mono font-bold text-lg hover:border-primary/50 hover:text-primary transition-colors cursor-default shadow-lg"
               >
                 {tech}
               </motion.div>
             ))}
          </div>
        </div>
      </section>

      {/* Recruitment Section */}
      <section id="recruitment" className="py-24 bg-background relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 skew-x-12" />
        <div className="container mx-auto px-6 relative z-10">
          <SectionHeading title="Junte-se a Nós" subtitle="Estamos sempre em busca de talentos excepcionais." />
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div 
              variants={fadeInUp}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true }}
            >
              <Card className="bg-gradient-to-br from-card to-card/50 border-white/5 h-full hover:border-primary/50 transition-colors">
                <CardHeader>
                  <Briefcase className="w-12 h-12 text-primary mb-4" />
                  <CardTitle className="text-2xl">Perfis Comerciais</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-center gap-2 text-muted-foreground">
                      <CheckCircle2 className="w-4 h-4 text-primary" /> Vendas consultivas
                    </li>
                    <li className="flex items-center gap-2 text-muted-foreground">
                      <CheckCircle2 className="w-4 h-4 text-primary" /> Gestão de contas
                    </li>
                    <li className="flex items-center gap-2 text-muted-foreground">
                      <CheckCircle2 className="w-4 h-4 text-primary" /> Networking B2B
                    </li>
                  </ul>
                  <Button variant="outline" className="w-full border-primary/20 hover:bg-primary/10">
                    Ver Vagas
                  </Button>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div 
              variants={fadeInUp}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Card className="bg-gradient-to-br from-card to-card/50 border-white/5 h-full hover:border-primary/50 transition-colors">
                <CardHeader>
                  <Code2 className="w-12 h-12 text-primary mb-4" />
                  <CardTitle className="text-2xl">Perfis Técnicos</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-center gap-2 text-muted-foreground">
                      <CheckCircle2 className="w-4 h-4 text-primary" /> Desenvolvedores Fullstack
                    </li>
                    <li className="flex items-center gap-2 text-muted-foreground">
                      <CheckCircle2 className="w-4 h-4 text-primary" /> Cientistas de Dados
                    </li>
                    <li className="flex items-center gap-2 text-muted-foreground">
                      <CheckCircle2 className="w-4 h-4 text-primary" /> Engenheiros de Dados
                    </li>
                  </ul>
                  <Button variant="outline" className="w-full border-primary/20 hover:bg-primary/10">
                    Ver Vagas
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-card border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-4xl font-bold mb-6">Vamos Conversar?</h2>
              <p className="text-lg text-muted-foreground mb-12">
                Tem um desafio de dados ou precisa modernizar seus sistemas? 
                Nossa equipe está pronta para entender sua necessidade.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Email</h4>
                    <p className="text-muted-foreground">contato@lcdados.com.br</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Telefone</h4>
                    <p className="text-muted-foreground">+55 (11) 99999-9999</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Localização</h4>
                    <p className="text-muted-foreground">São Paulo, SP - Brasil</p>
                  </div>
                </div>
              </div>
            </div>

            <Card className="bg-background/50 border-white/5 backdrop-blur-sm">
              <CardContent className="p-8">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Nome</FormLabel>
                          <FormControl>
                            <Input placeholder="Seu nome completo" className="bg-background border-white/10" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input placeholder="seu@email.com" className="bg-background border-white/10" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="subject"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Assunto</FormLabel>
                          <FormControl>
                            <Input placeholder="Como podemos ajudar?" className="bg-background border-white/10" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Mensagem</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Descreva seu projeto ou necessidade..." 
                              className="bg-background border-white/10 min-h-[120px]" 
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button 
                      type="submit" 
                      className="w-full bg-primary text-background font-bold h-12 text-lg hover:bg-primary/90"
                      disabled={mutation.isPending}
                    >
                      {mutation.isPending ? "Enviando..." : "Enviar Mensagem"}
                      {!mutation.isPending && <ArrowRight className="ml-2 w-5 h-5" />}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-black border-t border-white/10 text-center">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-center gap-2 mb-4 opacity-50">
            <Database className="w-5 h-5" />
            <span className="font-bold">LCDADOS</span>
          </div>
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} LCDADOS. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
