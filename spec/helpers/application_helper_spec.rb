require 'rails_helper'

RSpec.describe ApplicationHelper, type: :helper do
  describe '#web_application_json_ld_tag' do
    let(:html) { Nokogiri::HTML.fragment(helper.web_application_json_ld_tag) }
    let(:script) { html.at_css('script[type="application/ld+json"]') }

    it 'outputs a JSON-LD script tag' do
      expect(script).to be_present
    end

    it 'describes tanshuku as a free WebApplication' do
      data = JSON.parse(script.text)
      expect(data).to include(
        '@context' => 'https://schema.org',
        '@type' => 'WebApplication',
        'name' => 'tanshuku',
        'url' => 'https://tanshuku.site',
        'inLanguage' => 'ja',
        'isAccessibleForFree' => true
      )
      expect(data['offers']).to include('price' => 0, 'priceCurrency' => 'JPY')
    end
  end
end
