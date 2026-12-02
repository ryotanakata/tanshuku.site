require 'rails_helper'

RSpec.describe 'SEO files', type: :request do
  describe 'GET /robots.txt' do
    before { get '/robots.txt' }

    it 'allows crawling except the API' do
      expect(response).to have_http_status(:ok)
      expect(response.body).to include("User-agent: *\nAllow: /\nDisallow: /api/")
    end

    it 'points to the sitemap' do
      expect(response.body).to include('Sitemap: https://tanshuku.site/sitemap.xml')
    end
  end

  describe 'GET /sitemap.xml' do
    before { get '/sitemap.xml' }

    it 'returns a valid sitemap that contains the top, guide and terms pages' do
      expect(response).to have_http_status(:ok)
      doc = Nokogiri::XML(response.body) { |config| config.strict }
      locs = doc.xpath('//xmlns:url/xmlns:loc').map(&:text)
      expect(locs).to eq([ 'https://tanshuku.site/', 'https://tanshuku.site/safety', 'https://tanshuku.site/guide/qr', 'https://tanshuku.site/terms' ])
    end
  end
end
