/**
1300
 * Configure your Gatsby site with this file.
 *
 * See: https://www.gatsbyjs.org/docs/gatsby-config/
 */

module.exports = {
  siteMetadata: {
    title: "Ha Phan Tran - Your Trusted Data Expert",
    description: "This is Ha Phan Tran's Website - Your Trusted Data Expert" ,
    titleTemplate: `%s | Ha Phan Tran`,
    author: "@haphantran",
    igUsername: "@haphantran",
    image: "/twitter-img.png",
    url: "https://haphantran.com",
  },
  plugins:  [
    `gatsby-plugin-image`,
    `gatsby-plugin-sharp`,
    `gatsby-transformer-sharp`,
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `images`,
        path: `${__dirname}/src/assets/images`,
      },
    },
    `gatsby-plugin-react-helmet`,
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `data`,
        path: `${__dirname}/src/data`,
      },
    },
    `gatsby-transformer-json`,
  ],
}
