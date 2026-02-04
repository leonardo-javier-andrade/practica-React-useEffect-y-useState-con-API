import { useState, useEffect } from "react"

const Home = () => {
    let [name, setName] = useState("Juan")
    let [products, setProducts] = useState ([])

    const fetchingData = async () => {
        try {
            const response = await fetch("http://makeup-api.herokuapp.com/api/v1/products.json")
            if (response.ok) {

                const data = await response.json()
                console.log(data)
                setProducts(data)
            }
        }
        catch (error) {
            console.log("Error al obtener los datos", error)
        }
    }

    useEffect(() => {
        fetchingData()
    }, [])

    const HandleClick = () => {
        console.log("Haz hecho click en el botón")
        setName("Pedro")

    }
    return (
        <>
            <main>
                <h1>Bienvenido {name} a la página principal</h1>
                <button className="btn" onClick={HandleClick}>Cambiar Titulo</button>
                <section>

                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur, distinctio.</p>
                    <article>
                        <h2>Artículo Destacado</h2>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quidem.</p>
                    </article>
                </section>
               <section className="products-section">
  <h2>Lista de Productos</h2>

  <div className="products-grid">
    {products.map((product) => {
      return (
        <div className="product-card" key={product.id}>
          <img
            src={product.api_featured_image}
            alt={`imagen del producto ${product.name}`}
          />

          <h3>{product.name}</h3>

          <p className="price">
            Precio: {product.price ? `$${product.price}` : "Consultar"}
          </p>

          <p className="description">
            {product.description?.slice(0, 120)}...
          </p>

          <button className="btn btn-primary">Ver producto</button>
        </div>
      );
    })}
  </div>
</section>
            </main>
            <footer>
                <table>
                    <thead>
                        <tr>
                            <th>Nombre</th>
                            <th>Apellido</th>
                            <th>Edad</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Juan</td>
                            <td>Pérez</td>
                            <td>28</td>
                        </tr>
                        <tr>
                            <td>Ana</td>
                            <td>García</td>
                            <td>34</td>
                        </tr>
                        <tr>
                            <td>Carlos</td>
                            <td>Rodríguez</td>
                            <td>42</td>
                        </tr>
                    </tbody>
                </table>

                <p> © 2024 Mi Sitio Web
                </p>
            </footer>
        </>
    )
}

export { Home }