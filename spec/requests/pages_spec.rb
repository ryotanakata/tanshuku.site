require 'rails_helper'

RSpec.describe 'Pages', type: :request do
  let(:faq_data) { JSON.parse(Rails.root.join('app/frontend/constants/faqData.json').read) }

  def document
    Nokogiri::HTML(response.body)
  end

  def faq_page_questions
    script = document.css('script[type="application/ld+json"]').find { |s| JSON.parse(s.text)['@type'] == 'FAQPage' }
    JSON.parse(script.text)['mainEntity'].map { |q| q['name'] }
  end

  [
    { path: '/', page: 'top', title: 'tanshuku - シンプルな国産URL短縮サービス', url: 'https://tanshuku.site' },
    { path: '/safety', page: 'safety', title: '短縮URLの安全への取り組み｜国産URL短縮サービス tanshuku', url: 'https://tanshuku.site/safety' },
    { path: '/guide/qr', page: 'guide_qr', title: 'QRコードに入れるURLを短くする方法｜tanshuku', url: 'https://tanshuku.site/guide/qr' }
  ].each do |c|
    describe "GET #{c[:path]}" do
      before { get c[:path] }

      it 'returns 200 with the page name for React' do
        expect(response).to have_http_status(:ok)
        expect(document.at_css('#root')['data-page']).to eq(c[:page])
      end

      it 'has its own title, canonical and OGP url' do
        expect(document.at_css('title').text).to eq(c[:title])
        expect(document.at_css('link[rel="canonical"]')['href']).to eq(c[:url])
        expect(document.at_css('meta[property="og:url"]')['content']).to eq(c[:url])
        expect(document.at_css('meta[property="og:title"]')['content']).to eq(c[:title])
      end

      it 'outputs the FAQPage of the page' do
        expect(faq_page_questions).to eq(faq_data.fetch(c[:page]).map { |faq| faq['question'] })
      end
    end
  end

  describe 'GET /terms' do
    let(:url) { 'https://tanshuku.site/terms' }

    before { get '/terms' }

    it 'returns 200 with its own title, canonical and OGP url' do
      expect(response).to have_http_status(:ok)
      expect(document.at_css('#root')['data-page']).to eq('terms')
      expect(document.at_css('title').text).to eq('利用規約｜国産URL短縮サービス tanshuku')
      expect(document.at_css('link[rel="canonical"]')['href']).to eq(url)
      expect(document.at_css('meta[property="og:url"]')['content']).to eq(url)
    end

    it 'does not output a FAQPage' do
      types = document.css('script[type="application/ld+json"]').map { |s| JSON.parse(s.text)['@type'] }
      expect(types).not_to include('FAQPage')
    end
  end
end
