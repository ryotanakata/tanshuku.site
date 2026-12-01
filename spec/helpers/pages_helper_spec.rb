require 'rails_helper'

RSpec.describe PagesHelper, type: :helper do
  describe '#prerendered_page' do
    let(:prerendered_html) { '<header class="style_header__abc12"></header><h1>tanshuku</h1>' }
    let(:view_dir) { Dir.mktmpdir }

    before do
      # 本物のパーシャル解決を通すため、一時ディレクトリに事前描画ファイルを置いてビューパスに足す
      FileUtils.mkdir_p(File.join(view_dir, 'pages'))
      controller.prepend_view_path(view_dir)
    end

    after { FileUtils.remove_entry(view_dir) }

    def write_prerendered_file
      File.write(File.join(view_dir, 'pages', '_prerendered_top.html'), prerendered_html)
    end

    context 'when in production and the prerendered partial exists' do
      before do
        allow(Rails.env).to receive(:production?).and_return(true)
        write_prerendered_file
      end

      it 'renders the prerendered HTML as is (without escaping)' do
        expect(helper.prerendered_page('top')).to eq(prerendered_html)
      end
    end

    context 'when in production and the prerendered partial does not exist' do
      before { allow(Rails.env).to receive(:production?).and_return(true) }

      it 'returns nil so that the browser renders with createRoot' do
        expect(helper.prerendered_page('top')).to be_nil
      end
    end

    context 'when not in production' do
      before do
        allow(Rails.env).to receive(:production?).and_return(false)
        write_prerendered_file
      end

      it 'returns nil even if a (possibly stale) prerendered partial exists' do
        expect(helper.prerendered_page('top')).to be_nil
      end
    end
  end

  describe '#faq_page_json_ld_tag' do
    let(:faqs) { JSON.parse(Rails.root.join('app/frontend/constants/faqData.json').read) }
    let(:script) { Nokogiri::HTML.fragment(helper.faq_page_json_ld_tag).at_css('script[type="application/ld+json"]') }
    let(:data) { JSON.parse(script.text) }

    it 'outputs a FAQPage JSON-LD script tag' do
      expect(data).to include('@context' => 'https://schema.org', '@type' => 'FAQPage')
    end

    it 'contains the same questions and answers as the FAQ shown on the page' do
      expect(data['mainEntity'].map { |q| [ q['name'], q.dig('acceptedAnswer', 'text') ] })
        .to eq(faqs.map { |faq| [ faq['question'], faq['answer'] ] })
    end

    it 'covers the required topics' do
      questions = faqs.map { |faq| faq['question'] }.join("\n")
      expect(questions).to include('無料', '登録', '有効期限', '海外', '短縮できない')
    end
  end
end
