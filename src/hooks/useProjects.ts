import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";

export type Project = Tables<"projects">;

export function useProjects(type?: "completed" | "ongoing") {
  return useQuery({
    queryKey: ["projects", type],
    queryFn: async () => {
      let query = supabase
        .from("projects")
        .select("*")
        .eq("is_visible", true)
        .order("display_order", { ascending: true });

      if (type) {
        query = query.eq("project_type", type);
      }

      const { data, error } = await query;
      if (error) throw error;
      return data as Project[];
    },
  });
}

export function useAllProjects() {
  return useQuery({
    queryKey: ["projects", "all-admin"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .order("project_type")
        .order("display_order", { ascending: true });

      if (error) throw error;
      return data as Project[];
    },
  });
}
