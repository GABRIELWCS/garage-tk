import Image from "next/image";

export default function Home() {
  return (
    <main className="bg-black text-white">

      {/* ================= HEADER ================= */}

      <header className="absolute top-0 left-0 w-full z-20 flex items-center justify-between px-12 py-6">

        <div className="flex items-center gap-4">

          <Image
            src="/images/LogoGarageTK.png"
            alt="Logo Garage TK"
            width={130}
            height={90}
            className="rounded-2xl shadow-xl"
          />

          <div>
            <h1 className="text-7xl font-extrabold tracking-wide">
              <span className="text-red-600">GARAGE</span>{" "}
              <span className="text-white">TK</span>
            </h1>
          </div>

        </div>

        <nav className="flex gap-10 text-lg font-medium">

          <a href="#" className="hover:text-red-500 duration-300">
            Início
          </a>

          <a href="#servicos" className="hover:text-red-500 duration-300">
            Serviços
          </a>

          <a href="#galeria" className="hover:text-red-500 duration-300">
            Galeria
          </a>

          <a href="#contato" className="hover:text-red-500 duration-300">
            Contato
          </a>

        </nav>

      </header>

      {/* ================= HERO ================= */}

      <section
        className="relative h-screen bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage: "url('/images/hero.png')",
        }}
      >

        <div className="absolute inset-0 bg-black/70"></div>

        <div className="relative z-10 text-center px-6">

          <h2 className="text-8xl font-black tracking-widest uppercase mb-4 drop-shadow-xl">
            GARAGE TK
          </h2>

          <p className="text-3xl text-red-500 font-semibold uppercase tracking-wider mb-8">
            PINTURA AUTOMOTIVA PREMIUM
          </p>

          <p className="max-w-3xl mx-auto text-xl leading-9 text-gray-200 mb-12">
            Seu veículo merece um tratamento de excelência.
            <br />
            Trabalhamos com produtos premium, técnicas profissionais e acabamento impecável para entregar brilho, proteção e valorização ao seu carro.
          </p>

          <a
            href="https://wa.me/5522992022669?text=Olá!%20Vi%20o%20site%20da%20Garage%20TK%20e%20gostaria%20de%20solicitar%20um%20orçamento."
            target="_blank"
            rel="noopener noreferrer"
          >

            <button className="bg-red-600 hover:bg-red-700 hover:scale-105 transition-all duration-300 px-14 py-7 rounded-xl text-xl font-bold shadow-2xl cursor-pointer">
              Solicitar orçamento
            </button>

          </a>

        </div>

      </section>

      {/* ================= SERVIÇOS ================= */}

      <section
        id="servicos"
        className="bg-black py-24 px-10"
      >

        <div className="max-w-7xl mx-auto">

          <h2 className="text-5xl font-bold text-center mb-4">
            Nossos Serviços
          </h2>

          <p className="text-gray-400 text-center text-xl mb-16">
            Conheça alguns dos serviços realizados pela Garage TK.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

            <div className="bg-zinc-900 p-8 rounded-2xl border border-zinc-800 hover:border-red-600 hover:-translate-y-2 transition-all duration-300">
              <div className="text-5xl mb-5">🔧</div>
              <h3 className="text-2xl font-bold mb-3">Limpeza de Motor</h3>
              <p className="text-gray-400">
                Limpeza técnica preservando todos os componentes do veículo.
              </p>
            </div>

            <div className="bg-zinc-900 p-8 rounded-2xl border border-zinc-800 hover:border-red-600 hover:-translate-y-2 transition-all duration-300">
              <div className="text-5xl mb-5">🚗</div>
              <h3 className="text-2xl font-bold mb-3">Lavagem Técnica</h3>
              <p className="text-gray-400">
                Lavagem completa utilizando produtos premium para máxima proteção.
              </p>
            </div>

            <div className="bg-zinc-900 p-8 rounded-2xl border border-zinc-800 hover:border-red-600 hover:-translate-y-2 transition-all duration-300">
              <div className="text-5xl mb-5">🧽</div>
              <h3 className="text-2xl font-bold mb-3">Higienização Interna</h3>
              <p className="text-gray-400">
                Limpeza profunda removendo sujeiras, odores e bactérias.
              </p>
            </div>

            <div className="bg-zinc-900 p-8 rounded-2xl border border-zinc-800 hover:border-red-600 hover:-translate-y-2 transition-all duration-300">
              <div className="text-5xl mb-5">✨</div>
              <h3 className="text-2xl font-bold mb-3">Polimento</h3>
              <p className="text-gray-400">
                Recuperação do brilho e remoção de riscos superficiais.
              </p>
            </div>

            <div className="bg-zinc-900 p-8 rounded-2xl border border-zinc-800 hover:border-red-600 hover:-translate-y-2 transition-all duration-300">
              <div className="text-5xl mb-5">💎</div>
              <h3 className="text-2xl font-bold mb-3">Cristalização e Vitrificação</h3>
              <p className="text-gray-400">
                Proteção duradoura contra chuva, sol e sujeiras.
              </p>
            </div>

            <div className="bg-zinc-900 p-8 rounded-2xl border border-zinc-800 hover:border-red-600 hover:-translate-y-2 transition-all duration-300">
              <div className="text-5xl mb-5">💡</div>
              <h3 className="text-2xl font-bold mb-3">Revitalização de Faróis</h3>
              <p className="text-gray-400">
                Recupera a transparência e melhora a iluminação do veículo.
              </p>
            </div>

          </div>

        </div>

      </section>


            

      {/* ================= GALERIA ================= */}

<section
  id="galeria"
  className="bg-zinc-950 py-24 px-10"
>
  <div className="max-w-7xl mx-auto">

    <h2 className="text-5xl font-bold text-center mb-4">
      Nossa Galeria
    </h2>

    <p className="text-gray-400 text-center text-xl mb-16">
      Confira alguns dos resultados realizados pela Garage TK.
    </p>

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

      <Image
        src="/galeria/galeria02.png"
        alt="Serviço 1"
        width={600}
        height={600}
        className="rounded-xl border border-zinc-800 object-cover w-full h-72 hover:scale-105 hover:border-red-600 transition-all duration-300"
      />

      <Image
        src="/galeria/galeria03.png"
        alt="Serviço 2"
        width={600}
        height={600}
        className="rounded-xl border border-zinc-800 object-cover w-full h-72 hover:scale-105 hover:border-red-600 transition-all duration-300"
      />

      <Image
        src="/galeria/galeria04.png"
        alt="Serviço 3"
        width={600}
        height={600}
        className="rounded-xl border border-zinc-800 object-cover w-full h-72 hover:scale-105 hover:border-red-600 transition-all duration-300"
      />

      <Image
        src="/galeria/galeria06.png"
        alt="Serviço 4"
        width={600}
        height={600}
        className="rounded-xl border border-zinc-800 object-cover w-full h-72 hover:scale-105 hover:border-red-600 transition-all duration-300"
      />

      <Image
        src="/galeria/galeria07.png"
        alt="Serviço 5"
        width={600}
        height={600}
        className="rounded-xl border border-zinc-800 object-cover w-full h-72 hover:scale-105 hover:border-red-600 transition-all duration-300"
      />

      <Image
        src="/galeria/galeria08.png"
        alt="Serviço 6"
        width={600}
        height={600}
        className="rounded-xl border border-zinc-800 object-cover w-full h-72 hover:scale-105 hover:border-red-600 transition-all duration-300"
      />

      <Image
        src="/galeria/galeria09.png"
        alt="Serviço 7"
        width={600}
        height={600}
        className="rounded-xl border border-zinc-800 object-cover w-full h-72 hover:scale-105 hover:border-red-600 transition-all duration-300"
      />

      <Image
        src="/galeria/galeria10.png"
        alt="Serviço 8"
        width={600}
        height={600}
        className="rounded-xl border border-zinc-800 object-cover w-full h-72 hover:scale-105 hover:border-red-600 transition-all duration-300"
      />

      <Image
        src="/galeria/galeria11.png"
        alt="Serviço 9"
        width={600}
        height={600}
        className="rounded-xl border border-zinc-800 object-cover w-full h-72 hover:scale-105 hover:border-red-600 transition-all duration-300"
      />

      <Image
        src="/galeria/galeria12.png"
        alt="Serviço 10"
        width={600}
        height={600}
        className="rounded-xl border border-zinc-800 object-cover w-full h-72 hover:scale-105 hover:border-red-600 transition-all duration-300"
      />

      <Image
        src="/galeria/galeria13.png"
        alt="Serviço 11"
        width={600}
        height={600}
        className="rounded-xl border border-zinc-800 object-cover w-full h-72 hover:scale-105 hover:border-red-600 transition-all duration-300"
      />

      <Image
        src="/galeria/galeria15.webp"
        alt="Serviço 12"
        width={600}
        height={600}
        className="rounded-xl border border-zinc-800 object-cover w-full h-72 hover:scale-105 hover:border-red-600 transition-all duration-300"
      />
      
      <Image
        src="/galeria/galeria16.png"
        alt="Serviço 13"
        width={600}
        height={600}
        className="rounded-xl border border-zinc-800 object-cover w-full h-72 hover:scale-105 hover:border-red-600 transition-all duration-300"
      />

    

  </div>

</div>

 </section>




{/* ================= CONTATO ================= */}

<section
  id="contato"
  className="bg-black py-24 px-10"
>



  <div className="max-w-7xl mx-auto">

    <h2 className="text-5xl font-bold text-center mb-4">
      Entre em Contato
    </h2>

    <p className="text-gray-400 text-center text-xl mb-16">
      Solicite um orçamento sem compromisso. Será um prazer atender você!
    </p>

    <div className="grid md:grid-cols-2 gap-12">





      {/* Informações */}

      <div className="space-y-6">

        <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
          <h3 className="text-red-500 text-xl font-bold mb-2">
            📱 WhatsApp
          </h3>

          <p className="text-lg">
            (22) 99202-2669
          </p>
        </div>

        <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
          <h3 className="text-red-500 text-xl font-bold mb-2">
            📷 Instagram
          </h3>

          <a
            href="https://instagram.com/garagetk22"
            target="_blank"
            className="text-lg hover:text-red-500 transition"
          >
            @garagetk22

          </a>

        </div>

        <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
          <h3 className="text-red-500 text-xl font-bold mb-2">
            📍 Localização
          </h3>
          <p>Rua Lírios da Paz, número 713, Loja 2, bairro Âncora</p>
        </div>

          <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
            <h3 className="text-red-500 text-xl font-bold mb-4">
            🕒 Horário
            </h3>

             <div className="space-y-2 text-gray-300">
               <p><strong>Segunda:</strong> 08:00 - 18:30</p>
               <p><strong>Terça:</strong> 08:00 - 18:30</p>
               <p><strong>Quarta:</strong> 08:00 - 18:30</p>
               <p><strong>Quinta:</strong> 08:00 - 18:30</p>
               <p><strong>Sexta:</strong> 08:00 - 18:30</p>
               <p><strong>Sábado:</strong> 08:00 - 12:00</p>
               <p><strong>Domingo:</strong> Fechado</p>
  
              </div>

          </div>

      </div>


      {/* Botão */}

      <div className="flex flex-col justify-center items-center bg-zinc-900 rounded-2xl border border-zinc-800 p-10">

        <h3 className="text-3xl font-bold mb-6 text-center">
          Solicite seu orçamento
        </h3>

        <p className="text-gray-400 text-center mb-8">
          Clique no botão abaixo e fale conosco pelo WhatsApp.
        </p>

        <a
          href="https://wa.me/5522992022669?text=Olá!%20Vi%20o%20site%20da%20Garage%20TK%20e%20gostaria%20de%20solicitar%20um%20orçamento."
          target="_blank"
          rel="noopener noreferrer"
        >
          <button className="bg-red-600 hover:bg-red-700 hover:scale-105 transition-all duration-300 px-10 py-5 rounded-xl text-xl font-bold">
            Solicitar orçamento
          </button>
        </a>

      </div>

    </div>

  </div>
</section>

 </main>
  );
}