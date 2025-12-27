import { nanoid } from 'nanoid'
import './style.css'

const profile = {
  name: 'Dwi Wahyu',
  bio: 'Aspiring Data Analyst & Fullstack JavaScript Student'
}

const links = [
  { title: 'GitHub', url: 'https://github.com/dwiwwahyu' },
  { title: 'LinkedIn', url: 'https://linkedin.com/in/dwi-wahyu/' },
  { title: 'Portfolio', url: 'https://dwiwwahyu.github.io/myportofolio/' }
]

const app = document.querySelector('#app')

const container = document.createElement('div')
container.className = 'linktree'

// Avatar
const avatar = document.createElement('img')
avatar.src = '/avatar.png'
avatar.alt = 'Profile Avatar'
avatar.className = 'avatar'

// Name
const name = document.createElement('h1')
name.textContent = profile.name

// Bio
const bio = document.createElement('p')
bio.textContent = profile.bio
bio.className = 'bio'

// Append profile elements
container.appendChild(avatar)
container.appendChild(name)
container.appendChild(bio)

// Links
links.forEach(link => {
  const a = document.createElement('a')
  a.textContent = link.title
  a.href = link.url
  a.target = '_blank'
  a.id = nanoid()

  container.appendChild(a)
})

app.appendChild(container)
