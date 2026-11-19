import "@/styles"
import Header from "@/components/Header"
import Content from "@/components/Content";
import Footer from "@/components/Footer"

import pjt from "../../project.json"

export default function (props) {
  const { siteName, navItems } = pjt
  const title = props.title ? `${props.title} - ${siteName}` : siteName

  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width" />
        <title>{title}</title>
        <script src="/src/scripts/main.js" type="module" />
        <link rel="icon" href="/favicon.png" />
      </head>
      <body>
        <Header/>
        <Content/>
        <Footer/>
      </body>
    </html>
  )
}
