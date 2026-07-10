var resipes = [
    {
        name: "Beef Tacos",
        dec: "Flavorful Mexican tacos with seasoned ground beef",
        img: "img/imgOne.jpg",

        Ingredients: [
            "1 ciabatta bread",
            "200g fresh mozzarella, sliced",
            "2 large tomatoes, sliced",
            "Fresh basil leaves",
            "3 tablespoons pesto",
            "2 tablespoons balsamic glaze"
        ],

        Instructions: [
            "Prepare the bread and ingredients.",
            "Toast the bread lightly.",
            "Spread pesto on the bread.",
            "Add mozzarella, tomatoes and basil."
        ]
    },

    {
        name: "Chicken Stir-Fry",
        dec: "Quick and healthy stir-fry with colorful vegetables",
        img: "img/imgTow.jpg",

        Ingredients: [
            "Chicken breast",
            "Mixed vegetables",
            "Soy sauce",
            "Garlic"
        ],

        Instructions: [
            "Cut chicken into small pieces.",
            "Cook chicken until golden.",
            "Add vegetables and sauce.",
            "Serve hot."
        ]
    },

    {
        name: "Lasagna Bolognese",
        dec: "Classic Italian lasagna with rich meat sauce",
        img: "img/imgThree.avif",

        Ingredients: [
            "Lasagna sheets",
            "Ground beef",
            "Tomato sauce",
            "Mozzarella cheese"
        ],

        Instructions: [
            "Prepare the meat sauce.",
            "Layer lasagna sheets.",
            "Add cheese between layers.",
            "Bake until golden."
        ]
    },

    {
        name: "Shrimp Scampi",
        dec: "Garlicky shrimp in white wine butter sauce",
        img: "img/ImgFour.jpg",

        Ingredients: [
            "Fresh shrimp",
            "Garlic",
            "Butter",
            "White wine"
        ],

        Instructions: [
            "Clean the shrimp.",
            "Cook garlic with butter.",
            "Add shrimp and wine.",
            "Cook until ready."
        ]
    }
];


function updata()
{

    var number = Math.floor(Math.random() * resipes.length);


    var cartona = "";

    for (var i = 0; i < resipes[number].Ingredients.length; i++) {

        cartona += `
            <div class="mb-4">
                <span class="one rounded-5">${i + 1}</span>
                <span>${resipes[number].Ingredients[i]}</span>
            </div>
        `;

    }


    var cartonaTow = "";

    for (var i = 0; i < resipes[number].Instructions.length; i++) {

        cartonaTow += `
            <div class="d-flex mt-4 gap-4 mb-3">
                <div class="one-tow rounded-4">
                    ${i + 1}
                </div>

                <div>
                    <p>
                        ${resipes[number].Instructions[i]}
                    </p>
                </div>
            </div>
        `;

    }


    document.getElementById("demo").innerHTML = `<header id="demo">

    <div class="container recipe-container">

        <div class="row recipe-row">


            <!-- IMAGE SIDE -->
            <div class="col-lg-6">

                <div class="recipe-image-box">


                    <div class="rating-box">

                        <i class="fa-solid fa-star"></i>

                        <span class="Number">
                            4.9
                        </span>

                        <span class="reviews">
                            (478 reviews)
                        </span>

                    </div>



                    <img class="recipe-img"
                    src="${resipes[number].img}"
                    alt="Meal">





                    <div class="info-bar">


                        <div class="info-item">

                            <i class="fa-solid fa-clock"></i>

                            <span>
                                Prep Time
                            </span>

                            <b>
                                30 min
                            </b>

                        </div>




                        <div class="info-item">

                            <i class="fa-solid fa-fire-burner"></i>

                            <span>
                                Cook Time
                            </span>

                            <b>
                                90 min
                            </b>

                        </div>





                        <div class="info-item">

                            <i class="fa-solid fa-users"></i>

                            <span>
                                Servings
                            </span>

                            <b>
                                4 people
                            </b>

                        </div>



                    </div>


                </div>


            </div>






            <!-- DETAILS SIDE -->

            <div class="col-lg-6">


                <div class="recipe-details">


                    <div class="top-area">


                        <div>


                            <div class="tags">

                                <span class="Intermediate">
                                    Intermediate
                                </span>


                                <span class="Italian">
                                    Italian
                                </span>


                            </div>




                            <div class="Lasagna">


                                <h4>
                                    ${resipes[number].name}
                                </h4>


                                <p>
                                    ${resipes[number].dec}
                                </p>


                            </div>



                        </div>





                        <div class="actions">


                            <i class="fa-solid fa-bookmark"></i>


                            <i class="fa-solid fa-share-nodes"></i>


                        </div>



                    </div>







                    <div class="warning-box">


                        <i class="fa-solid fa-triangle-exclamation"></i>


                        <div>


                            <h6>
                                Extended Preparation Time
                            </h6>


                            <p>
                                This recipe requires more than 45 minutes to prepare. Plan accordingly!
                            </p>


                        </div>


                    </div>







                    <!-- TABS -->


                    <ul class="nav nav-tabs custom-tabs">


                        <li class="nav-item">

                            <button 
                            class="nav-link active"
                            data-bs-toggle="tab"
                            data-bs-target="#home-tab-pane">

                                <i class="fa-solid fa-list-check"></i>
                                Ingredients

                            </button>

                        </li>




                        <li class="nav-item">

                            <button 
                            class="nav-link"
                            data-bs-toggle="tab"
                            data-bs-target="#profile-tab-pane">


                                <i class="fa-solid fa-book-open"></i>
                                Instructions


                            </button>


                        </li>





                        <li class="nav-item">


                            <button 
                            class="nav-link"
                            data-bs-toggle="tab"
                            data-bs-target="#contact-tab-pane">


                                <i class="fa-solid fa-chart-pie"></i>
                                Nutrition


                            </button>


                        </li>



                    </ul>









                    <div class="tab-content">





                        <!-- INGREDIENTS -->


                        <div class="tab-pane fade show active"
                        id="home-tab-pane">


                            <div class="ingredients-box">


                                ${cartona}


                            </div>


                        </div>








                        <!-- INSTRUCTIONS -->


                        <div class="tab-pane fade instructions-box"
                        id="profile-tab-pane">


                            ${cartonaTow}


                        </div>









                        <!-- NUTRITION -->


                        <div class="tab-pane fade"
                        id="contact-tab-pane">


                            <div class="nutrition-grid">


                                <div>

                                    <div class="nutrition-item">
                                        Calories : 680 kcal
                                    </div>


                                    <div class="nutrition-item">
                                        Carbohydrates : 52g
                                    </div>


                                    <div class="nutrition-item">
                                        Fiber : 3g
                                    </div>


                                </div>





                                <div>


                                    <div class="nutrition-item">
                                        Protein : 48g
                                    </div>


                                    <div class="nutrition-item">
                                        Fat : 22g
                                    </div>


                                    <div class="nutrition-item">
                                        Sodium : 1180mg
                                    </div>


                                </div>


                            </div>



                        </div>







                    </div>







                    <button class="bt"
                    onclick="updata()">

                        Try Another Recipe

                    </button>




                </div>


            </div>



        </div>


    </div>


</header>


`;
}