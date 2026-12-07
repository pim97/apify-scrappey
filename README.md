![Scrappey web scraping API](https://scrappey.com/scrape-min.png)

**Scrappey Web Scraping API** fetches any public web page through a real headless browser or a fast HTTP client, routes it through residential, mobile or datacenter proxies in 120+ countries, and returns the rendered HTML, text, cookies and screenshots as clean JSON in your Apify dataset. It runs on the [Scrappey.com](https://scrappey.com) web scraping API, so you get Scrappey's managed browsers and proxies inside your Apify workflows, schedules and integrations.

## What is Scrappey Web Scraping API?

Scrappey Web Scraping API is an Apify Actor that wraps the Scrappey.com scraping API. You give it a URL, and it returns the page the way a real visitor sees it, with JavaScript rendered. You don't need to run browsers, rotate proxies or manage cookies yourself.

Use it when a plain HTTP request returns an empty page, a different page than your browser shows, or fails on every retry.

## What can this web scraper do?

- **Render JavaScript pages** in a managed headless browser (React, Vue, Angular and other single-page apps)
- **Switch to HTTP-only mode** (`requestType: "request"`) for fast, low-cost requests to static pages and JSON APIs
- **Pick a proxy country** from 120+ countries, or use premium residential or mobile proxies
- **Bring your own proxy** in `http://user:pass@ip:port` format
- **Keep sessions** across runs, so cookies and logins carry over between requests
- **Automate the browser** with click, type, scroll, wait, hover, dropdown, JavaScript execution, conditions and loops
- **Send any HTTP method**: GET, POST, PUT, PATCH and DELETE, with custom headers, cookies and local storage
- **Capture output**: HTML, visible text, links, images, screenshots, session video, response headers and exit IP

## How to scrape a website with Scrappey

1. Create a free Scrappey account at [scrappey.com](https://scrappey.com). There's no credit card and no subscription.
2. Copy your API key from the [Scrappey dashboard](https://app.scrappey.com).
3. Open this Actor's **Input** tab and paste the key into **Scrappey API Key**.
4. Enter the **Target URL** and choose **Browser** or **Request** mode.
5. Click **Start**. The scraped page appears in the **Output** tab.
6. Download the results as JSON, CSV or Excel, or fetch them with the Apify API.

## How much does web scraping with Scrappey cost?

Two parts make up the price:

- **Scrappey requests** are billed to your own Scrappey account. A full-browser request uses 1 credit and an HTTP request uses 0.1 credit, at about €0.001 per credit before volume bonuses. Only successful requests are billed. See [Scrappey pricing](https://scrappey.com/pricing).
- **Apify platform usage** covers the Actor run itself. The run mostly waits for the Scrappey API to answer, so compute use is small and the Apify free plan covers plenty of runs.

New Scrappey accounts get a free trial, so you can test this Actor before you pay anything.

## Input example

```json
{
    "scrappeyApiKey": "YOUR_SCRAPPEY_API_KEY",
    "url": "https://httpbin.rs/get",
    "cmd": "request.get",
    "requestType": "browser",
    "proxyCountry": "UnitedStates",
    "screenshot": true,
    "screenshotUpload": true
}
```

### POST request with a JSON body

```json
{
    "scrappeyApiKey": "YOUR_SCRAPPEY_API_KEY",
    "url": "https://httpbin.rs/post",
    "cmd": "request.post",
    "postData": { "query": "web scraping", "page": 1 }
}
```

### Browser automation

```json
{
    "scrappeyApiKey": "YOUR_SCRAPPEY_API_KEY",
    "url": "https://example.com/search",
    "browserActions": [
        { "type": "wait_for_selector", "cssSelector": "#search" },
        { "type": "type", "cssSelector": "#search", "text": "laptops" },
        { "type": "click", "cssSelector": "#submit", "waitForSelector": ".results" },
        { "type": "execute_js", "code": "document.querySelectorAll('.result').length" }
    ]
}
```

## Output example

Each run saves one item to the dataset. The **Overview** view in the Output tab shows the URL, status code, session, screenshot and HTML.

```json
{
    "url": "https://httpbin.rs/get",
    "cmd": "request.get",
    "verified": true,
    "statusCode": 200,
    "currentUrl": "https://httpbin.rs/get",
    "userAgent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) ...",
    "cookies": [],
    "cookieString": "",
    "responseHeaders": { "content-type": "application/json" },
    "html": "<html>...</html>",
    "innerText": "...",
    "ipInfo": { "country": "United States", "city": "New York" },
    "session": "a1b2c3d4",
    "timeElapsed": 2140,
    "screenshotUrl": "https://...",
    "javascriptReturn": null,
    "timestamp": "2026-12-07T09:00:00.000Z"
}
```

## Input options

| Option | Type | Description |
|--------|------|-------------|
| `scrappeyApiKey` | string | Your Scrappey API key (required) |
| `url` | string | Target URL (required) |
| `cmd` | string | `request.get` (default), `request.post`, `request.put`, `request.patch`, `request.delete` |
| `requestType` | string | `browser` (default) renders JavaScript; `request` is HTTP-only and cheaper |
| `postData` | object | Request body for POST, PUT and PATCH |
| `proxyCountry` | string | Proxy country, e.g. `UnitedStates`, `Germany`, `UnitedKingdom` |
| `premiumProxy` | boolean | Use premium residential proxies |
| `mobileProxy` | boolean | Use mobile carrier proxies |
| `proxy` | string | Your own proxy, `http://user:pass@ip:port` |
| `session` | string | Session ID to reuse cookies and state between runs |
| `browserActions` | array | Browser actions to run on the page |
| `customHeaders` | object | Extra HTTP headers |
| `cookiejar` | array | Cookies to set before the request |
| `localStorage` | object | Local storage values to set in the browser |
| `cssSelector` | string | Return only the content that matches this selector |
| `innerText` | boolean | Include the visible page text |
| `includeLinks` / `includeImages` | boolean | Include all link or image URLs |
| `screenshot` / `screenshotUpload` | boolean | Capture a screenshot, optionally as a hosted URL |
| `video` | boolean | Record the browser session |
| `interceptFetchRequest` | string | Return the response of a matching background request |
| `fullPageLoad` | boolean | Wait until every resource has loaded |
| `timeout` | integer | Request timeout in ms (default 300000) |

## Browser actions

| Action | What it does |
|--------|--------------|
| `click` | Click an element |
| `type` | Type text into an input |
| `wait` | Wait a number of milliseconds |
| `wait_for_selector` | Wait until an element appears |
| `scroll` | Scroll to an element or the bottom of the page |
| `hover` | Hover over an element |
| `keyboard` | Press keys |
| `dropdown` | Choose an option in a select |
| `execute_js` | Run JavaScript and return the result in `javascriptReturn` |
| `if` / `while` | Run actions conditionally or in a loop |
| `goto` | Open another URL in the same session |

See the full list in the [browser actions docs](https://docs.scrappey.com/docs/browser-actions).

## Use cases

- **E-commerce and price monitoring**: product pages, prices and stock levels
- **SEO and SERP tracking**: search results and rankings by country
- **Lead generation**: public business directories and listings
- **Market research**: reviews, marketplaces and travel sites
- **AI and LLM pipelines**: clean page text for RAG and agents
- **QA and monitoring**: screenshots of pages from different countries

## FAQ

### Do I need a Scrappey account?

Yes. The Actor sends requests through your Scrappey API key. Sign-up is free and includes a trial, with no credit card required.

### What happens if I run it without an API key?

The run finishes without making a request and saves one result with a link to get a free key and the steps to start. Add your key and run again.

### When should I use browser mode or request mode?

Use **browser** mode for pages that load content with JavaScript or need clicks and scrolling. Use **request** mode for static HTML and JSON APIs. It's faster and costs a tenth of a browser request.

### Can I keep a login or cart between runs?

Yes. Copy the `session` value from a run's output into the next run's **Session ID** input, and Scrappey keeps the cookies and browser state.

### Can I use this web scraping API from code?

Yes. Call the Actor through the [Apify API](https://docs.apify.com/api/v2) or the Apify Python and JavaScript clients, or call the [Scrappey API](https://docs.scrappey.com/docs/api-reference) directly.

### Can I connect it to Make, Zapier, n8n or Google Sheets?

Yes. Apify integrations, webhooks and schedules work with this Actor like with any other.

### What does an error code mean?

| Code | Meaning | What to try |
|------|---------|-------------|
| CODE-0001 | Server busy | Retry with backoff |
| CODE-0002 | Request not completed | Try another proxy country |
| CODE-0007 | Proxy error | Check your custom proxy credentials |
| CODE-0010 | Page not reached | Turn on premium proxy |
| CODE-0029 | Too many sessions | Wait for old sessions to close |
| CODE-0032 | Verification not completed | Retry the request |

### Is web scraping legal?

Scrappey is built for accessing publicly available web data. Respect each site's terms of service and applicable laws, and don't collect personal data without a lawful basis.

## Support and resources

- [Scrappey documentation](https://docs.scrappey.com)
- [Scrappey request builder](https://app.scrappey.com/#/builder)
- [Scrappey Discord](https://discord.gg/rwwqFFec4W) or [support@scrappey.com](mailto:support@scrappey.com)
- Report an Actor issue in the **Issues** tab or on [GitHub](https://github.com/pim97/apify-scrappey/issues)

Source code: [github.com/pim97/apify-scrappey](https://github.com/pim97/apify-scrappey) (MIT). To deploy your own copy, run `apify login` and then `apify push`.
