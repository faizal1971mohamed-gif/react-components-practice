// Props: name, links ([{ label, url }])
export default function Footer({ name, links }) {
  return (
    <footer className="footer">
      <p>&copy; {new Date().getFullYear()} {name}</p>
      <ul>
        {links.map((link) => (
          <li key={link.label}>
            <a href={link.url}>{link.label}</a>
          </li>
        ))}
      </ul>
    </footer>
  )
}
