import React from "react"
import { graphql } from "gatsby"
import Hero from "../components/Hero"
import Services from "../components/Services"
import Jobs from "../components/Jobs"
import Projects from "../components/Projects"
import Blogs from "../components/Blogs"
import Seo from '../components/Seo'

const IndexPage =  ({ data }) => {
  const {
    allProjectsJson: { nodes: projects },
    allBlogsJson: {nodes: blogs}
  } = data

  return (
     <>
      <Seo title="Home" />
      <main>
        <Hero />
        <Services />
        <Jobs />
        <Projects title="featured projects" showLink projects={projects} />
        <Blogs blogs={blogs} title="latest articles" showLink/>
      </main>
    </>
  )
  }

export const query = graphql`
  {
    allProjectsJson(filter: { featured: { eq: true } }) {
      nodes {
        description
        featured
        github
        id
        title
        url
        stack {
          id
          title
        }
        image {
          childImageSharp {
            gatsbyImageData(placeholder: BLURRED, layout: CONSTRAINED)
          }
        }
      }
      totalCount
    }

     allBlogsJson(sort: { date: DESC }, limit: 3) {
      nodes {
        slug
        content
        desc
        date(formatString: "MMMM Do, YYYY")
        id
        title
        category
        image {
          childImageSharp {
            gatsbyImageData(placeholder: BLURRED, layout: CONSTRAINED)
          }
        }
      }
    }
  }
`

export default IndexPage