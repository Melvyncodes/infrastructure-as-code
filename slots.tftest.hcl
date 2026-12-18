run "default_pair" {
  command = apply
  assert {
    condition     = join(",", output.slots) == "slot-01,slot-02"
    error_message = "Expected a stable pair of named slots."
  }
}

run "scale_up" {
  command = apply
  variables {
    replicas = 4
  }
  assert {
    condition     = length(output.slots) == 4 && output.slots[3] == "slot-04"
    error_message = "Expected four sequential slots."
  }
}

run "scale_to_zero" {
  command = apply
  variables {
    replicas = 0
  }
  assert {
    condition     = length(output.slots) == 0
    error_message = "Expected an empty inventory."
  }
}

run "reject_fraction" {
  command = plan
  variables {
    replicas = 1.5
  }
  expect_failures = [var.replicas]
}
