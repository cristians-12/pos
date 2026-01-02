'use client'
import InputFormik from '@/components/input-formik';
import { createMenu, CreateMenuData } from '@/services/menu.service';
import { IIngredient } from '@/types/menu/interface';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Field, Form, Formik } from 'formik';

interface Props {
    ingredients: IIngredient[];
}

export default function CreateMenuForm({ ingredients }: Props) {

    const queryClient = useQueryClient();

    const createMenuMutation = useMutation({
        mutationFn: createMenu,
        onSuccess: () => {
            // Invalidar queries relacionadas para refrescar datos
            queryClient.invalidateQueries({ queryKey: ['menus'] });

            // router.push('/menus');
        },
        onError: (error: any) => {
            console.error('Error al crear menú:', error);
            alert(`Error: ${error.message}`);
        }
    });

    const handleSubmit = (values: CreateMenuData) => {
        createMenuMutation.mutate(values);
    };

    return (
        <Formik
            initialValues={
                {
                    name: '',
                    price: 0,
                    ingredients: []
                }
            }
            onSubmit={handleSubmit}
        >
            {
                ({ values }) =>
                (<Form className='flex flex-col '>
                    <label>Nombre del platillo</label>
                    <InputFormik
                        name='name'
                        type='text'
                        value={values.name}
                    />
                    <label>Precio</label>
                    <InputFormik
                        name='price'
                        type='number'
                        value={values.price}
                    />
                    <div>
                        <label>Tus ingredientes</label> <br />
                        {ingredients.map((ingredient) => (
                            <label key={ingredient.id}>
                                <Field
                                    type="checkbox"
                                    name="ingredients"
                                    value={ingredient.id.toString()}
                                />
                                {ingredient.name}
                            </label>
                        ))}
                    </div>
                    <button>Enviar</button>
                </Form>
                )
            }
        </Formik >
    );
}