import '@/styles'
import Header from "@/layouts/Header";
import Content from "@/layouts/Content";
import Footer from "@/layouts/Footer";
import { metadata } from "@/pages";

export default function (props) {
  const {
    children
  } = props

  const { title } = metadata

  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8"/>
        <meta
          name="viewport"
          content="width=device-width"
        />
        <meta
          content="ie=edge"
        />
        <title>{`Positivus | ${title}`}</title>
        <script src="/src/scripts/main.js" type="module"></script>
      </head>
      <body>
        <Header/>
        <Content>
          {children}
        </Content>
        <Footer/>
      </body>
    </html>
  )
}
