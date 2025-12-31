type IndexProps = {
  users: object[],
}

const Index = (props: IndexProps) => {
  const { users } = props 
  console.log(props)
  return(
    <div>
      {users.map((user) => (
          <div>
            <p>Name: {user.name}</p>
            <p>Name: {user.email}</p>
          </div>
      ))}
    </div>
  )
}

export default Index