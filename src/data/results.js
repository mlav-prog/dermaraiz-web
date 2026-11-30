import { resultImages, treatmentImages } from "../assets/images";
import implantMarkingSeparate from "../assets/registros-noviembre/implante-marcacion-separada.webp";
import implantPostSeparate from "../assets/registros-noviembre/implante-post-separado.webp";
import followUpBeforeSeparate from "../assets/registros-noviembre/seguimiento-antes-separado.webp";
import followUpAfterSeparate from "../assets/registros-noviembre/seguimiento-despues-separado.webp";
import treatmentBefore from "../assets/registros-noviembre/tratamiento-antes-original.webp";
import treatmentFiveMonths from "../assets/registros-noviembre/tratamiento-5-meses-original.webp";
import implantBeforeNovember from "../assets/registros-noviembre/implante-antes-original.webp";
import implantImmediateNovember from "../assets/registros-noviembre/implante-post-original.webp";
import implantFourMonths from "../assets/registros-noviembre/implante-4-meses-original.webp";

export const comparisonCases = [
    {
        category: "Mesoterapia capilar",
        title: "Primer mes y mes 4",
        treatmentKey: "mesoterapia",
        description:
            "Seguimiento real de mesoterapia capilar entre la primera evaluación y el cuarto mes de tratamiento.",
        beforeLabel: "Primer mes",
        afterLabel: "Mes 4",
        beforeImage: resultImages.mesotherapyMonthOne,
        beforeAlt: "Primer mes de tratamiento de mesoterapia capilar en Dermaraíz CABA",
        beforeFocus: "mesotherapyBefore",
        beforeOrientation: "implantDirection",
        afterImage: resultImages.mesotherapyMonthFour,
        afterAlt: "Mes 4 de tratamiento de mesoterapia capilar en Dermaraíz CABA",
        afterFocus: "mesotherapyAfter",
        afterOrientation: "implantDirection",
    },
    {
        category: "Seguimiento capilar",
        title: "Evolución capilar femenina",
        treatmentKey: "diagnostico",
        description:
            "Registro comparativo de evolución durante un tratamiento capilar personalizado.",
        beforeLabel: "Antes",
        afterLabel: "Después",
        beforeImage: resultImages.femaleAugustBefore,
        beforeAlt: "Antes y después de tratamiento capilar femenino en Dermaraíz Buenos Aires",
        beforeFocus: "femaleAugustBefore",
        beforeOrientation: "implantDirection",
        afterImage: resultImages.femaleAugustAfter,
        afterAlt: "Evolución de tratamiento capilar femenino en Dermaraíz Buenos Aires",
        afterFocus: "femaleAugustAfter",
        afterOrientation: "implantDirection",
    },
    {
        category: "Seguimiento capilar",
        title: "Evolución femenina a 4 meses",
        treatmentKey: "diagnostico",
        description:
            "Seguimiento real de recuperación de densidad y cobertura capilar luego de cuatro meses de tratamiento.",
        beforeLabel: "Antes",
        afterLabel: "4 meses",
        beforeImage: resultImages.femaleSeptemberBefore,
        beforeAlt: "Antes de tratamiento capilar femenino en Dermaraíz Buenos Aires",
        beforeFocus: "femaleSeptemberBefore",
        afterImage: resultImages.femaleSeptemberFourMonths,
        afterAlt: "Evolución femenina a cuatro meses de tratamiento capilar en Dermaraíz Buenos Aires",
        afterFocus: "femaleSeptemberAfter",
    },
    {
        category: "Seguimiento capilar",
        title: "Evolución de densidad capilar",
        treatmentKey: "diagnostico",
        description:
            "Comparación real de evolución capilar durante el seguimiento del tratamiento indicado.",
        beforeLabel: "Antes",
        afterLabel: "Después",
        beforeImage: resultImages.maleAugustBefore,
        beforeAlt: "Antes y después de tratamiento capilar masculino en Dermaraíz Buenos Aires",
        beforeFocus: "maleAugustBefore",
        beforeOrientation: "implantDirection",
        afterImage: resultImages.maleAugustAfter,
        afterAlt: "Evolución de densidad capilar masculina en Dermaraíz Buenos Aires",
        afterFocus: "maleAugustAfter",
        afterOrientation: "implantDirection",
    },
    {
        category: "Implante capilar FUE",
        title: "Antes y post inmediato",
        treatmentKey: "implante",
        description:
            "Registro del mismo proceso en etapa previa y post procedimiento inmediato, presentado como control quirúrgico.",
        beforeLabel: "Antes",
        afterLabel: "Post inmediato",
        beforeImage: resultImages.implantBefore,
        beforeAlt: "Antes de implante capilar FUE en Dermaraíz Buenos Aires",
        beforeFocus: "implantBefore",
        afterImage: resultImages.implantPost,
        afterAlt: "Post inmediato de implante capilar FUE en Dermaraíz Buenos Aires",
        afterFocus: "implantPost",
    },
    {
        category: "Implante capilar",
        title: "Marcación previa y post inmediato",
        treatmentKey: "implante",
        description: "Marcación antes del implante y aspecto al finalizar el procedimiento. Este registro no muestra la evolución del crecimiento.",
        beforeImage: implantMarkingSeparate,
        beforeAlt: "Marcación previa del área a implantar",
        beforeLabel: "Marcación previa",
        beforeFocus: "novemberFull",
        afterImage: implantPostSeparate,
        afterAlt: "Aspecto inmediato al finalizar el implante",
        afterLabel: "Post inmediato",
        afterFocus: "novemberFull",
    },
    {
        category: "Tratamiento capilar",
        title: "Seguimiento capilar",
        treatmentKey: "diagnostico",
        description: "Registro comparativo del cuero cabelludo en dos momentos del seguimiento.",
        beforeImage: followUpBeforeSeparate,
        beforeAlt: "Registro inicial del cuero cabelludo visto desde arriba",
        beforeLabel: "Antes",
        beforeFocus: "novemberFull",
        afterImage: followUpAfterSeparate,
        afterAlt: "Registro posterior del cuero cabelludo durante el tratamiento",
        afterLabel: "Después",
        afterFocus: "novemberFull",
    },
    {
        category: "Implante capilar",
        title: "Evolución del implante a 4 meses",
        layout: "timeline",
        treatmentKey: "implante",
        description: "Antes del implante, post inmediato y seguimiento a cuatro meses. La última foto muestra una etapa de evolución, no el resultado final.",
        images: [
            { image: implantBeforeNovember, alt: "Coronilla antes del implante capilar", label: "Antes", focus: "novemberImplantBefore" },
            { image: implantImmediateNovember, alt: "Zona implantada al finalizar el procedimiento", label: "Post inmediato", focus: "novemberImplantPost" },
            { image: implantFourMonths, alt: "Seguimiento de coronilla a cuatro meses del implante", label: "4 meses", focus: "novemberImplantFourMonths" },
        ],
    },
    {
        category: "Seguimiento capilar",
        title: "Tratamiento capilar: seguimiento a 5 meses",
        layout: "pairs",
        treatmentKey: "diagnostico",
        description:
            "Registro del mismo caso desde distintos ángulos, con nuevas fotografías del seguimiento a cinco meses.",
        images: [
            {
                image: resultImages.septemberBefore,
                alt: "Vista cenital antes del seguimiento capilar masculino en Dermaraíz Buenos Aires",
                label: "Antes · vista superior",
                focus: "septemberBefore",
            },
            {
                image: resultImages.septemberAfter,
                alt: "Vista cenital después del seguimiento capilar masculino en Dermaraíz Buenos Aires",
                label: "Después · vista superior",
                focus: "septemberAfter",
            },
            {
                image: resultImages.septemberBeforeFront,
                alt: "Vista frontal antes del seguimiento capilar masculino en Dermaraíz Buenos Aires",
                label: "Antes · vista frontal",
                focus: "septemberBeforeFront",
            },
            {
                image: resultImages.septemberAfterFront,
                alt: "Vista frontal después del seguimiento capilar masculino en Dermaraíz Buenos Aires",
                label: "Después · vista frontal",
                focus: "septemberAfterFront",
            },
            {
                image: treatmentBefore,
                alt: "Vista superior previa del caso de tratamiento capilar",
                label: "Antes · registro adicional",
                focus: "novemberFull",
            },
            {
                image: treatmentFiveMonths,
                alt: "Vista superior del seguimiento a cinco meses de tratamiento capilar",
                label: "5 meses · vista superior",
                focus: "novemberFull",
            },
        ],
    },
];

export const resultRecords = [
    {
        image: treatmentImages.implantFue,
        alt: "Procedimiento capilar realizado por equipo médico de Dermaraíz en CABA",
        category: "Procedimiento",
        title: "Trabajo técnico en consultorio",
        treatmentKey: "implante",
        imageFocus: "procedure",
        description:
            "Cada procedimiento se realiza con planificación, cuidado del detalle y acompañamiento profesional.",
    },
    {
        image: resultImages.implantImmediateAugust,
        toneDown: true,
        alt: "Post inmediato de implante capilar FUE con zona implantada en Dermaraíz Buenos Aires",
        category: "Implante capilar",
        title: "Zona implantada post procedimiento",
        treatmentKey: "implante",
        imageFocus: "implantImmediate",
        description:
            "Registro clínico de la zona receptora al finalizar el implante capilar FUE.",
    },
    {
        image: treatmentImages.implantFrontMarking,
        alt: "Diseño frontal previo a implante capilar FUE en Dermaraíz",
        category: "Implante capilar",
        title: "Diseño y planificación",
        treatmentKey: "implante",
        description:
            "Marcación previa para definir distribución, cobertura y naturalidad.",
    },
    {
        image: treatmentImages.implantDonorMarking,
        alt: "Marcación de zona donante para implante capilar FUE en Dermaraíz",
        category: "Implante capilar",
        title: "Zona donante",
        treatmentKey: "implante",
        description:
            "Planificación de la zona donante antes de la extracción folicular.",
    },
    {
        image: treatmentImages.implantFrontalPostAugust,
        alt: "Zona frontal posterior a implante capilar FUE en Dermaraíz",
        category: "Implante capilar",
        title: "Control de zona receptora",
        treatmentKey: "implante",
        description:
            "Registro visual de la zona receptora luego del procedimiento.",
    },
    {
        image: treatmentImages.prpApplication,
        alt: "Aplicación localizada de tratamiento capilar en Dermaraíz Buenos Aires",
        category: "Tratamiento capilar",
        title: "Aplicación localizada",
        treatmentKey: "prp",
        imageFocus: "application",
        description:
            "Registro de aplicación en cuero cabelludo como parte de un abordaje capilar personalizado.",
    },
    {
        image: treatmentImages.diagnosisLarisaConsultation,
        alt: "Consulta personalizada de diagnóstico capilar con Larisa en Dermaraíz CABA",
        category: "Consulta",
        title: "Evaluación y planificación",
        treatmentKey: "diagnostico",
        imageFocus: "consultationTeam",
        description:
            "La consulta inicial permite evaluar el caso y definir un plan acorde a cada paciente.",
    },
];
