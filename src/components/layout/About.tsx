import Section from "../ui/Section";

export default function About() {
  return (
    <Section title="Sobre">
      <div className="flex text-fg-2 transition-colors duration-300">
        {/*Decoration*/}
        <div className="w-0.5 shrink-0 self-stretch mr-4 rounded-full bg-accent transition-colors duration-300"></div>

        {/* About me */}
        <div className="flex flex-col gap-4">
          <p>
            Sou desenvolvedor e Analista de QA, formado em Análise e
            Desenvolvimento de Sistemas. Hoje trabalho na CodXis com qualidade
            de software em produtos web e mobile e, fora do trabalho, sigo
            desenvolvendo projetos pessoais.
          </p>

          <p>
            Boa parte do que aparece por aqui vem desses projetos. Gosto de
            construir aplicações web do início ao fim, principalmente com
            React, TypeScript, Node.js e Python.
          </p>

          <p>
            No QA, meu dia a dia passa por testes manuais, automação
            end-to-end com Playwright e Robot Framework, testes de API com
            Postman e Newman e automação mobile Android com Appium. Também
            integro esses testes em pipelines com GitHub Actions. Como também
            programo, consigo investigar problemas com mais contexto e, quando
            faz sentido, criar ferramentas para facilitar o trabalho.
          </p>
        </div>
      </div>
    </Section>
  );
}
