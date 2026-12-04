import Image from "next/image";

export default function Home() {
  const newLocal = "text-gray-400";
  return (
    <main className="bg-black text-white overflow-x-hidden">

      {/* ================= HEADER ================= */}

<header className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md">

  <div className="max-w-7xl mx-auto flex items-center justify-between px-5 md:px-10 py-4">

    <div className="flex items-center gap-3">

      <Image
        src="/images/LogoGarageTK.png"
        alt="Garage TK"
        width={55}
        height={55}
        className="rounded-lg"
      />

      <h1 className="text-2xl md:text-5xl font-black">
        <span className="text-red-600">GARAGE</span>{" "}
        <span className="text-white">TK</span>
      </h1>

    </div>

    <nav className="hidden md:flex gap-8 font-semibold">

      <a href="#inicio" className="hover:text-red-500">
        Início
      </a>

      <a href="#servicos" className="hover:text-red-500">
        Serviços
      </a>

      <a href="#galeria" className="hover:text-red-500">
        Galeria
      </a>

      <a href="#contato" className="hover:text-red-500">
        Contato
      </a>

    </nav>

  </div>

</header>

      {/* ================= HERO ================= */}

      <section
        className="relative min-h-screen bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage: "url('/images/hero.png')",
        }}
      >

        <div className="absolute inset-0 bg-black/70"></div>

        <div className="relative z-10 text-center px-6">

          <h2 className="text-5xl md:text-8xl font-black tracking-widest uppercase mb-4 drop-shadow-xl">
            GARAGE TK
          </h2>

          <p className="text-xl md:text-2xl text-red-500 font-semibold uppercase tracking-wider mb-8">
            PINTURA AUTOMOTIVA PREMIUM
          </p>

          <p className="max-w-3xl mx-auto text-lg md:text-2xl leading-9 text-gray-200 mb-12 px-6">
            Seu veículo merece um tratamento de excelência.
            <br />
            Trabalhamos com produtos premium, técnicas profissionais e acabamento impecável para entregar brilho, proteção e valorização ao seu carro.
          </p>

          <a
            href="https://wa.me/5522992022669?text=Olá!%20Vi%20o%20site%20da%20Garage%20TK%20e%20gostaria%20de%20solicitar%20um%20orçamento."
            target="_blank"
            rel="noopener noreferrer"
          >

            <button className="w-full md:w-auto bg-red-600 hover:bg-red-700 hover:scale-105 transition-all duration-300 px-8 py-4 rounded-xl text-xl font-bold shadow-2xl cursor-pointer">
              Solicitar orçamento
            </button>

          </a>

        </div>

      </section>

      {/* ================= SERVIÇOS ================= */}

 <section
    id="servicos"
    className="bg-black py-20 px-5 md:px-10"
    >
    <div className="max-w-7xl mx-auto">

     <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
      Nossos Serviços
     </h2>

     <p className="text-gray-400 text-center text-lg md:text-xl mb-12 md:mb-16 max-w-2xl mx-auto">
      Conheça alguns dos serviços realizados pela Garage TK.
     </p>

     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

      {/* Polimento */}

      <div className="bg-zinc-900 p-6 md:p-7 rounded-2xl border border-zinc-800 hover:border-red-600 hover:-translate-y-2 transition-all duration-300">
        <div className="text-4xl md:text-5xl mb-5">✨</div>

        <h3 className="text-xl md:text-2xl font-bold mb-3">
          Polimento
        </h3>

        <p className="text-gray-400 text-sm md:text-base">
          Recuperação do brilho e remoção de riscos superficiais.
        </p>
      </div>

      {/* Cristalização */}

      <div className="bg-zinc-900 p-6 md:p-7 rounded-2xl border border-zinc-800 hover:border-red-600 hover:-translate-y-2 transition-all duration-300">
        <div className="text-4xl md:text-5xl mb-5">💎</div>

        <h3 className="text-xl md:text-2xl font-bold mb-3">
          Cristalização e Vitrificação
        </h3>

        <p className="text-gray-400 text-sm md:text-base">
          Proteção duradoura contra chuva, sol e sujeiras.
        </p>
      </div>

      {/* Faróis */}

      <div className="bg-zinc-900 p-6 md:p-7 rounded-2xl border border-zinc-800 hover:border-red-600 hover:-translate-y-2 transition-all duration-300">
        <div className="text-4xl md:text-5xl mb-5">💡</div>

        <h3 className="text-xl md:text-2xl font-bold mb-3">
          Revitalização de Faróis
        </h3>

        <p className="text-gray-400 text-sm md:text-base">
          Recupera a transparência e melhora a iluminação do veículo.
        </p>
      </div>

      {/* Pintura */}

      <div className="bg-zinc-900 p-6 md:p-7 rounded-2xl border border-zinc-800 hover:border-red-600 hover:-translate-y-2 transition-all duration-300">
        <div className="text-4xl md:text-5xl mb-5">🎨</div>

        <h3 className="text-xl md:text-2xl font-bold mb-3">
          Pintura Geral
        </h3>

        <p className="text-gray-400 text-sm md:text-base">
          Pintura automotiva completa com acabamento profissional e alta qualidade.
        </p>
      </div>

      {/* Retoque */}

      <div className="bg-zinc-900 p-6 md:p-7 rounded-2xl border border-zinc-800 hover:border-red-600 hover:-translate-y-2 transition-all duration-300">
         <div className="text-4xl md:text-5xl mb-5">🖌️</div>

         <h3 className="text-xl md:text-2xl font-bold mb-3">
          Retoque
         </h3>

         <p className="text-gray-400 text-sm md:text-base">
          Correção de riscos, pequenas avarias e imperfeições na pintura.
         </p>
       </div>

      </div>

    </div>
 </section>


            

      {/* ================= GALERIA ================= */}


<section
  id="galeria"
  className="bg-zinc-950 py-20 px-5 md:px-10"
 >
  <div className="max-w-7xl mx-auto">

    <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
      Nossa Galeria
    </h2>

    <p className="text-gray-400 text-center text-lg md:text-xl mb-12 md:mb-16 max-w-2xl mx-auto">
      Confira alguns dos resultados realizados pela Garage TK.
    </p>

    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">

      <Image
        src="/galeria/galeria02.png"
        alt="Polimento automotivo"
        width={600}
        height={600}
        className="rounded-xl border border-zinc-800 object-cover w-full aspect-square md:h-72 hover:scale-105 hover:border-red-600 transition-all duration-300 cursor-pointer"
      />

      <Image
        src="/galeria/galeria03.png"
        alt="Pintura automotiva"
        width={600}
        height={600}
        className="rounded-xl border border-zinc-800 object-cover w-full aspect-square md:h-72 hover:scale-105 hover:border-red-600 transition-all duration-300 cursor-pointer"
      />

      <Image
        src="/galeria/galeria04.png"
        alt="Estética automotiva"
        width={600}
        height={600}
        className="rounded-xl border border-zinc-800 object-cover w-full aspect-square md:h-72 hover:scale-105 hover:border-red-600 transition-all duration-300 cursor-pointer"
      />

      <Image
        src="/galeria/galeria06.png"
        alt="Revitalização automotiva"
        width={600}
        height={600}
        className="rounded-xl border border-zinc-800 object-cover w-full aspect-square md:h-72 hover:scale-105 hover:border-red-600 transition-all duration-300 cursor-pointer"
      />

      <Image
        src="/galeria/galeria07.png"
        alt="Resultado de pintura"
        width={600}
        height={600}
        className="rounded-xl border border-zinc-800 object-cover w-full aspect-square md:h-72 hover:scale-105 hover:border-red-600 transition-all duration-300 cursor-pointer"
      />

      <Image
        src="/galeria/galeria08.png"
        alt="Serviço automotivo"
        width={600}
        height={600}
        className="rounded-xl border border-zinc-800 object-cover w-full aspect-square md:h-72 hover:scale-105 hover:border-red-600 transition-all duration-300 cursor-pointer"
      />

      <Image
        src="/galeria/galeria09.png"
        alt="Detalhamento automotivo"
        width={600}
        height={600}
        className="rounded-xl border border-zinc-800 object-cover w-full aspect-square md:h-72 hover:scale-105 hover:border-red-600 transition-all duration-300 cursor-pointer"
      />

      <Image
        src="/galeria/galeria10.png"
        alt="Polimento profissional"
        width={600}
        height={600}
        className="rounded-xl border border-zinc-800 object-cover w-full aspect-square md:h-72 hover:scale-105 hover:border-red-600 transition-all duration-300 cursor-pointer"
      />

      <Image
        src="/galeria/galeria11.png"
        alt="Pintura premium"
        width={600}
        height={600}
        className="rounded-xl border border-zinc-800 object-cover w-full aspect-square md:h-72 hover:scale-105 hover:border-red-600 transition-all duration-300 cursor-pointer"
      />

      <Image
        src="/galeria/galeria12.png"
        alt="Acabamento automotivo"
        width={600}
        height={600}
        className="rounded-xl border border-zinc-800 object-cover w-full aspect-square md:h-72 hover:scale-105 hover:border-red-600 transition-all duration-300 cursor-pointer"
      />

      <Image
        src="/galeria/galeria13.png"
        alt="Retoque de pintura"
        width={600}
        height={600}
        className="rounded-xl border border-zinc-800 object-cover w-full aspect-square md:h-72 hover:scale-105 hover:border-red-600 transition-all duration-300 cursor-pointer"
      />

      <Image
        src="/galeria/galeria15.webp"
        alt="Cristalização automotiva"
        width={600}
        height={600}
        className="rounded-xl border border-zinc-800 object-cover w-full aspect-square md:h-72 hover:scale-105 hover:border-red-600 transition-all duration-300 cursor-pointer"
      />

      <Image
        src="/galeria/galeria16.png"
        alt="Garage TK"
        width={600}
        height={600}
        className="rounded-xl border border-zinc-800 object-cover w-full aspect-square md:h-72 hover:scale-105 hover:border-red-600 transition-all duration-300 cursor-pointer"
      />

    </div>

  </div>

</section>



{/* ================= CONTATO ================= */}

<section
  id="contato"
  className="bg-black py-20 px-5 md:px-10"
 >
  <div className="max-w-7xl mx-auto">

    <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
      Entre em Contato
    </h2>

    <p className="text-gray-400 text-center text-lg md:text-xl mb-12 md:mb-16 max-w-2xl mx-auto">
      Solicite um orçamento sem compromisso. Será um prazer atender você!
    </p>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">

      {/* Informações */}

      <div className="space-y-6">

        <div className="bg-zinc-900 p-5 md:p-6 rounded-2xl border border-zinc-800">
          <h3 className="text-red-500 text-lg md:text-xl font-bold mb-2">
            📱 WhatsApp
          </h3>

          <p className="text-base md:text-lg">
            (22) 99202-2669
          </p>
        </div>

        <div className="bg-zinc-900 p-5 md:p-6 rounded-2xl border border-zinc-800">
          <h3 className="text-red-500 text-lg md:text-xl font-bold mb-2">
            📷 Instagram
          </h3>

          <a
            href="https://instagram.com/garagetk22"
            target="_blank"
            rel="noopener noreferrer"
            className="text-base md:text-lg hover:text-red-500 transition"
            >
            @garagetk22
          </a>

        </div>

        <div className="bg-zinc-900 p-5 md:p-6 rounded-2xl border border-zinc-800">
          <h3 className="text-red-500 text-lg md:text-xl font-bold mb-2">
            📍 Localização
          </h3>

          <p className="text-base md:text-lg">
            Rua Lírios da Paz, número 713, Loja 2, bairro Âncora
          </p>

        </div>

        <div className="bg-zinc-900 p-5 md:p-6 rounded-2xl border border-zinc-800">

          <h3 className="text-red-500 text-lg md:text-xl font-bold mb-4">
            🕒 Horário
          </h3>

          <div className="space-y-2 text-gray-300 text-sm md:text-base">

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

      <div className="flex flex-col justify-center items-center bg-zinc-900 rounded-2xl border border-zinc-800 p-8 md:p-10">

        <h3 className="text-2xl md:text-3xl font-bold mb-6 text-center">
          Solicite seu orçamento
        </h3>

        <p className="text-gray-400 text-center text-base md:text-lg mb-8 max-w-md">
          Clique no botão abaixo e fale conosco pelo WhatsApp.
        </p>

        <a
          href="https://wa.me/5522992022669?text=Olá!%20Vi%20o%20site%20da%20Garage%20TK%20e%20gostaria%20de%20solicitar%20um%20orçamento."
          target="_blank"
          rel="noopener noreferrer"
          className="w-full md:w-auto"
         >

          <button className="w-full md:w-auto bg-red-600 hover:bg-red-700 hover:scale-105 transition-all duration-300 px-8 md:px-10 py-4 md:py-5 rounded-xl text-lg md:text-xl font-bold cursor-pointer">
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