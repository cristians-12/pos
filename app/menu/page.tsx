import CreateIngredientForm from "@/components/dashboard/ingredient/create-ingredient-form";

export default function page(){
    return(
        <div>
            <CreateIngredientForm
            onSubmit={(ingredient) => {
                console.log(ingredient);
            }}
            />
        </div>
    )
}