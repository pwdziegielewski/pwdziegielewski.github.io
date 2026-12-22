# Z każdego pliku w _tematy tworzy dwie strony: polską i angielską.
module Strona
  class Tematy < Jekyll::Generator
    ADRES = { "pl" => "/dydaktyka/", "en" => "/en/teaching/" }.freeze

    def generate(site)
      site.collections["tematy"].docs.each do |temat|
        slug = temat.basename_without_ext
        ADRES.each do |jezyk, baza|
          strona = Jekyll::PageWithoutAFile.new(site, site.source, "#{baza}#{slug}", "index.html")
          inny = jezyk == "pl" ? "en" : "pl"
          tytul = temat.data["tytul_#{jezyk}"].to_s
          tytul = temat.data["tytul_pl"] if tytul.empty?
          strona.data.merge!(
            "layout" => "temat", "lang" => jezyk, "title" => tytul,
            "menu" => "dydaktyka", "skrypty" => ["lekcje.js"], "inny_jezyk" => "#{ADRES[inny]}#{slug}/",
            "temat" => temat.data, "slug" => slug
          )
          site.pages << strona
        end
      end
    end
  end
end
