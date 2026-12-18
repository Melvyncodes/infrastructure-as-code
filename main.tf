terraform {
  required_version = ">= 1.6, < 2.0"
}

variable "replicas" {
  type    = number
  default = 2
  validation {
    condition     = var.replicas == floor(var.replicas) && var.replicas >= 0 && var.replicas <= 6
    error_message = "Choose a whole number from zero to six."
  }
}

resource "terraform_data" "slot" {
  count = var.replicas
  input = format("slot-%02d", count.index + 1)
}

output "slots" {
  value = terraform_data.slot[*].output
}
