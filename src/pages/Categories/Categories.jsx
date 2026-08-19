import { useEffect, useState } from "react";
import API from "../../services/api";
import Navbar from "../../components/Navbar/Navbar";
import "./Categories.css";


const Categories = () => {


    const [categories, setCategories] = useState([]);




    const getCategories = async () => {


        try {


            const res = await API.post("/category/getAll");


            console.log(
                "Category Data:",
                res.data
            );



            setCategories(
                res.data.data || []
            );



        } catch(error) {


            console.log(
                "Category Error:",
                error
            );


        }


    };





    useEffect(() => {


        getCategories();


    }, []);







    return (

        <>


            <Navbar />



            <div className="categories-page">



                <h1>
                    All Categories
                </h1>





                <div className="category-grid">



                    {


                    categories.length > 0 ?



                    categories.map((category)=>(



                        <div

                        className="category-card"

                        key={category._id}

                        >




                            <img


                            src={

                                category.image

                                ?

                                `http://localhost:3001/${category.image}`

                                :

                                "https://via.placeholder.com/300"

                            }


                            alt={category.name}


                            />







                            <h3>

                                {category.name}

                            </h3>





                            <p>

                                {category.description}

                            </p>





                        </div>



                    ))





                    :





                    <h2>
                        No Category Found
                    </h2>




                    }





                </div>





            </div>



        </>


    );


};



export default Categories;