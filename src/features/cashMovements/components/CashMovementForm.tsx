import React, {useEffect,useState} from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import axios from "axios";
// IMPORTANTE: Importamos el objeto 'styles'
import styles from "./CashMovementForm.module.css"; 

// Definición de tipos
interface Employee {
   id : string;
   name : string;
   cuit : string;
   file : string;
}

interface Subcategory{
  id:string;
  description:string;
}

interface Category {
  id:string;
  description: string;
  employeeRelated: boolean;
  subcategories?: Subcategory[];
}

const cashMovementSchema = z.object({
  expense: z.boolean(),
  amount: z.number().min(0.01, "Monto requerido"),
  categoryId: z.string().min(1, "Selecciona categoría"),
  subcategoryId: z.string(),
  employeeId: z.string(),
  date: z.string().min(1, "Fecha requerida"),
  description: z.string().min(1, "Detalle requerido").max(250),
  invoiced: z.boolean()
});

type CashMovementFormValues = z.infer<typeof cashMovementSchema>;

export const CashMovementForm: React.FC<{ onRefresh: () => void }> = ({ onRefresh }) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const[employees, setEmployees] = useState<Employee[]>([]);
  const [availableSubcategories, setAvailableSubcategories] = useState<Subcategory[]>([]);
  
  const { register, handleSubmit, reset, watch, setValue, formState: { errors, isSubmitting } } = 
  useForm<CashMovementFormValues>({
    resolver: zodResolver(cashMovementSchema),
    defaultValues: { 
      expense: true,
      amount: 0,
      categoryId:"",
      subcategoryId:"", 
      employeeId:"",
      date: new Date().toISOString().split("T")[0], 
      description: "", 
      invoiced: false 
    }
  });
  const selectedCategoryId = watch("categoryId");

  useEffect(() => {
    const fetchData = async () => {
      try{
        const[catRes,empRes] = await Promise.all([
          axios.get<Category[]>("/api/Category/get-all"),
          axios.get<Employee[]>("/api/Employee/get-all")
        ]);  
        setCategories(catRes.data);
        setEmployees(empRes.data);
     }catch (error) {
        console.error("Error fetching categories:", error);
     }
    };
    fetchData();
  }, []);

  const selectedCategory = categories.find(cat => cat.id === selectedCategoryId); 
  console.log("Categoría seleccionada:", selectedCategory);
  const showEmployeeSelect = selectedCategory?.employeeRelated === true;

  useEffect(()=>{
    if (selectedCategoryId){
      if (selectedCategory?.subcategories){
        setAvailableSubcategories(selectedCategory.subcategories);
      } else {
        setAvailableSubcategories([]);
      }
      const category = categories.find(cat => cat.id === selectedCategoryId);

      if (category && category.subcategories && category.subcategories.length > 0) {
        setAvailableSubcategories(category.subcategories);
      } else {
        setAvailableSubcategories([]);
      }
    }else{
      setAvailableSubcategories([]);
    }
    setValue("subcategoryId", "");
    setValue("employeeId", "");
  },[selectedCategoryId, selectedCategory,setValue]);

  const onSubmit  = async (data: CashMovementFormValues) => {
    try {
      await axios.post("/api/CashMovement", data);
      alert("✅ Éxito");
      reset();
      onRefresh();
    } catch (error: unknown) {
       alert("❌ Error de conexión");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.formContainer}>
      <h2 className={styles.title}>Nuevo Movimiento</h2>
      <div className={styles.fieldGroup} style={{ marginBottom: '1.5rem' }}>
        <label className={styles.checkboxGroup}>
          <input 
            type="checkbox" 
            {...register("expense")} 
            className={styles.checkbox} 
          />
          <span className={styles.label} style={{ fontWeight: 'bold' }}>
            Egreso
          </span>
        </label>
      </div>
      <div className={styles.grid}>
        <div className={styles.fieldGroup}>
          <label className={styles.label}>Monto ($)</label>
          <input
            type="number"
            step="0.01"
            {...register("amount",{valueAsNumber: true})}
            className={`${styles.input} ${errors.amount ? styles.inputError : ""}`}
          />
          {errors.amount && <span className={styles.errorMessage}>{errors.amount.message}</span>}
        </div>

        <div className={styles.fieldGroup}>
          <label className={styles.label}>Fecha</label>
          <input type="date" {...register("date")} className={styles.input} />
        </div>
      </div>

      <div className={styles.fieldGroup}>
        <label className={styles.label}>Categoría</label>
        <select
          {...register("categoryId")}
          className={`${styles.input} ${errors.categoryId ? styles.inputError : ""}`}>
          <option value="">Selecciona una categoría</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.description}
            </option>
          ))}
        </select>
        {errors.categoryId && <span className={styles.errorMessage}>{errors.categoryId.message}</span>}
      </div>
      {availableSubcategories.length > 0 && (
        <div className={styles.fieldGroup}>
          <label className={styles.label}>Subcategoría</label>
          <select
            {...register("subcategoryId")}
            className={styles.input}
          >
          <option value="">Sin subcategoria</option>
            {availableSubcategories.map(sub => (
              <option key={sub.id} value={sub.id}>
                {sub.description}
              </option>
            ))}
          </select>
        </div>
      )}

      {showEmployeeSelect && (
      <div className={styles.fieldGroup}>
        <label className={styles.label}>Empleado Asignado</label>
        <select
          {...register("employeeId")}
          className={`${styles.input} ${errors.employeeId ? styles.inputError : ""}`}
        >
          <option value="">Selecciona un empleado</option>
          {employees.map((emp) => (
            <option key={emp.id} value={emp.id}>
              {emp.name} - {emp.file} -{emp.cuit}
            </option>
          ))}
        </select>
        {errors.employeeId && <span className={styles.errorMessage}>{errors.employeeId.message}</span>}
      </div>
    )}
        <div className={styles.fieldGroup}>
        <label className={styles.label}>Detalles</label>
        <textarea
          {...register("description")}
          className={`${styles.textarea} ${errors.description ? styles.inputError : ""}`}
          rows={3}
        />
        {errors.description && <span className={styles.errorMessage}>{errors.description.message}</span>}
      </div >

      <label className={styles.checkboxGroup}>
        <input type="checkbox" {...register("invoiced")} className={styles.checkbox} />
        <span className={styles.label}>¿Posee factura / comprobante?</span>
      </label>

      <button type="submit" disabled={isSubmitting} className={styles.submitButton}>
        {isSubmitting ? "Guardando..." : "Registrar Movimiento"}
      </button>
    </form>
  );
};